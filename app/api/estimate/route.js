const DEFAULT_CRM_SUPABASE_URL = "https://yzsqqwaoiyzqarsohupj.supabase.co";

function normalizeCrmService(service) {
  const value = String(service || "").toLowerCase();
  if (value.includes("solar")) return "Solar Panel Cleaning";
  if (value.includes("storefront") || value.includes("commercial")) return "Storefront Window Cleaning";
  if (value.includes("hard water")) return "Hard Water Removal";
  if (value.includes("acid")) return "Acid Graffiti Removal";
  if (value.includes("scratch")) return "Scratch Removal";
  if (value.includes("tint")) return "Tint Removal";
  if (value.includes("recurring")) return "Recurring Maintenance";
  return "Residential Window Cleaning";
}

function normalizeCrmLeadType(propertyType) {
  const value = String(propertyType || "").toLowerCase();
  return value.includes("commercial") || value.includes("business") || value.includes("storefront")
    ? "Commercial"
    : "Residential";
}

async function syncLeadToCrm({
  fullName,
  phone,
  email,
  city,
  service,
  propertyType,
  preferredContact,
  bestTime,
  referralSource,
  leadSource,
  landingPage,
  pageTitle,
  comments,
}) {
  const supabaseUrl = process.env.CRM_SUPABASE_URL || DEFAULT_CRM_SUPABASE_URL;
  const serviceKey = process.env.CRM_SUPABASE_SERVICE_ROLE_KEY;
  const ownerUserId = process.env.CRM_OWNER_USER_ID;

  if (!serviceKey || !ownerUserId) {
    console.warn("CRM sync skipped: missing CRM_SUPABASE_SERVICE_ROLE_KEY or CRM_OWNER_USER_ID.");
    return false;
  }

  const authHeaders = {
    apikey: serviceKey,
    "Content-Type": "application/json",
  };

  // Legacy service-role JWTs are accepted as Bearer tokens. New sb_secret_ keys
  // authenticate through the apikey header and should not be used as Bearer tokens.
  if (serviceKey.startsWith("eyJ")) {
    authHeaders.Authorization = `Bearer ${serviceKey}`;
  }

  const rowUrl = `${supabaseUrl}/rest/v1/crm_data?user_id=eq.${encodeURIComponent(ownerUserId)}&select=data`;
  const currentResp = await fetch(rowUrl, {
    method: "GET",
    headers: authHeaders,
    cache: "no-store",
  });

  if (!currentResp.ok) {
    throw new Error(`CRM read failed (${currentResp.status}): ${await currentResp.text().catch(() => "")}`);
  }

  const rows = await currentResp.json();
  if (!Array.isArray(rows) || rows.length !== 1) {
    throw new Error(`CRM sync expected exactly one crm_data row for the configured owner, found ${Array.isArray(rows) ? rows.length : 0}.`);
  }

  const currentData = rows[0]?.data && typeof rows[0].data === "object" ? rows[0].data : {};
  const currentLeads = Array.isArray(currentData.leads) ? currentData.leads : [];
  const now = new Date();

  const notes = [
    landingPage ? `Landing page: ${landingPage}` : "",
    pageTitle ? `Page title: ${pageTitle}` : "",
    propertyType ? `Property type: ${propertyType}` : "",
    preferredContact ? `Preferred contact: ${preferredContact}` : "",
    bestTime ? `Best time: ${bestTime}` : "",
    referralSource ? `How they heard about us: ${referralSource}` : "",
    leadSource ? `Original lead source: ${leadSource}` : "",
    comments ? `Comments: ${comments}` : "",
  ].filter(Boolean).join("\n");

  const crmLead = {
    id: crypto.randomUUID(),
    name: fullName,
    phone,
    email,
    address: city,
    source: "Website",
    leadType: normalizeCrmLeadType(propertyType),
    dateCreated: now.toISOString().slice(0, 10),
    service: normalizeCrmService(service),
    status: "New Lead",
    quoteAmount: "",
    followupDate: "",
    priority: "Normal",
    assignedTo: "",
    notes,
  };

  const nextData = {
    ...currentData,
    leads: [...currentLeads, crmLead],
    updatedAt: now.toISOString(),
  };

  const patchResp = await fetch(`${supabaseUrl}/rest/v1/crm_data?user_id=eq.${encodeURIComponent(ownerUserId)}`, {
    method: "PATCH",
    headers: {
      ...authHeaders,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      data: nextData,
      updated_at: now.toISOString(),
    }),
  });

  if (!patchResp.ok) {
    throw new Error(`CRM write failed (${patchResp.status}): ${await patchResp.text().catch(() => "")}`);
  }

  return true;
}

export async function POST(req) {
  try {
    const body = await req.json();

    // Basic validation
    const fullName = (body.fullName || "").trim();
    const phone = (body.phone || "").trim();
    const city = (body.city || "").trim();

    if (!fullName || !phone || !city) {
      return new Response(JSON.stringify({ ok: false, error: "Missing required fields." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Honeypot anti-spam (frontend should send hp="")
    if (body.hp && String(body.hp).trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ ok: false, error: "Missing RESEND_API_KEY." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const toEmail = process.env.ESTIMATE_TO_EMAIL || "info@magicglovecleaning.com";
    const fromEmail = process.env.ESTIMATE_FROM_EMAIL || "onboarding@resend.dev";

    const preferredContact = body.preferredContact || "";
    const bestTime = body.bestTime || "";
    const service = body.service || "";
    const propertyType = body.propertyType || "";
    const referralSource = body.referralSource || "";
    const leadSource = body.leadSource || "Website Landing Page";
    const referrer = req.headers.get("referer") || "";
    let referrerPath = "";

    try {
      referrerPath = referrer ? new URL(referrer).pathname : "";
    } catch {
      referrerPath = referrer;
    }

    const landingPage = body.landingPage || referrerPath || "Unknown page";
    const pageTitle = body.pageTitle || (referrerPath ? `Window Cleaning Lead — ${referrerPath}` : "");
    const email = (body.email || "").trim();
    const comments = body.comments || "";

    const subject = `New Estimate Request — ${fullName} (${city})`;

    const text = `
New Estimate Request

Name: ${fullName}
Phone: ${phone}
Email: ${email || "(not provided)"}
City: ${city}

Lead Source: ${leadSource}
Landing Page: ${landingPage}
Page Title: ${pageTitle || "(not provided)"}

Service: ${service}
Property Type: ${propertyType}
Preferred Contact: ${preferredContact}
Best Time: ${bestTime}
How they heard about you: ${referralSource || "(not selected)"}

Comments:
${comments || "(none)"}
`.trim();

    const payload = {
      from: `Magic Glove Estimates <${fromEmail}>`,
      to: [toEmail],
      subject,
      text,
      ...(email ? { reply_to: email } : {}),
    };

    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      console.error("Resend API error:", resp.status, errText);
      return new Response(JSON.stringify({ ok: false, error: "Email failed to send." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    let crmSynced = false;
    try {
      crmSynced = await syncLeadToCrm({
        fullName,
        phone,
        email,
        city,
        service,
        propertyType,
        preferredContact,
        bestTime,
        referralSource,
        leadSource,
        landingPage,
        pageTitle,
        comments,
      });
    } catch (crmError) {
      // Do not make the customer's estimate submission fail if CRM sync has a temporary problem.
      console.error("CRM sync error:", crmError);
    }

    return new Response(JSON.stringify({ ok: true, crmSynced }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("API error:", err);
    return new Response(JSON.stringify({ ok: false, error: "Server error." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
