---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 632753a78706a280d821e26adaadf2c3f97bb19c13d6c466181e7cc63cb5cbb4
title: Analyze HTTP and Security Traffic for an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_analyze_eCDN_traffic.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_analyze_eCDN_traffic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb61d104c0cab93220c78ced350e4737b329c417ca7af8eb2c78bd117235bd7c
description: To get insights into HTTP traffic and security data, use the eCDN Analytics tab in B2C Commerce Business Manager. The Analytics tab shows the Traffic Analysis timeline chart, top traffic statistics across multiple dimensions, and per-rule activity. Switch between HTTP and Security views to see request traffic or firewall events for the same zone and time range.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Analyze HTTP and Security Traffic for an eCDN Zone

To get insights into HTTP traffic and security data, use the eCDN Analytics tab in B2C Commerce Business Manager. The Analytics tab shows the Traffic Analysis timeline chart, top traffic statistics across multiple dimensions, and per-rule activity. Switch between HTTP and Security views to see request traffic or firewall events for the same zone and time range.

Looking for the Crypto, Security Rules, Speed, Customization, Logs, or Under Attack Mode controls on the same screen? See the Configure an eCDN Zone in Business Manager guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note HTTP and Security analytics are available on SCAPI zones from the Production instance. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Locate the zone you want to configure, and select **Configure Zone** from the actions menu.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)
    
    Tip **On-Demand Sandbox (ODS) zones:** Select the shared storefront zone or shared BM zone for your realm. Because ODS uses a shared zone model, analytics reflect aggregate traffic across all ODS instances in the realm rather than per-instance traffic. To narrow results to a specific instance, apply a site context filter — each error type then appears per site.
4. Click the **Analytics** tab. The Analytics tab opens in HTTP mode by default. Use the toggle near the top of the tab to switch between two views of the same zone and time range.
    
    - **HTTP** — Request traffic to your zone, including request volume, top source IPs, user agents, paths, hostnames, countries, and ASNs. Use this view for performance, traffic-shape, and capacity questions.
    - **Security** — Firewall events that fired on your zone, including managed-rule hits, custom firewall rule hits, rate-limit rule hits, and the sampled security log entries that triggered them. Use this view for security investigations.
    
    ![Analytics tab in Security mode showing the HTTP / Security toggle, time-range dropdown, Add Filter, and Traffic Analysis timeline chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_analytics.png)
5. (Optional) Set the time range by clicking the time-range dropdown in the top-right of the Analytics tab and choose any value between the past 30 minutes and the past 30 days. The view defaults to the past 24 hours. The selected range applies to the Traffic Analysis chart, the Top Statistics panels, and the Sampled Logs table at the bottom of the tab.
6. (Optional) Click **Add Filter** at the top of the Analytics tab to narrow the view. Filters apply across the chart, top statistics, and sampled logs together. Pick a filter dimension (for example, country, ASN, action taken, or user agent) and a value, then click **Apply**. To clear all active filters and return to the default view, click **Clear All Filters**.

The Traffic Analysis chart shows your zone's request volume over the selected time range. The X axis is time (local timezone of your viewing environment); the Y axis is request count. Hover over any point to see the exact count for that interval.

**Read the Top Statistics**

Below the Traffic Analysis chart, the Top Statistics section presents the top values across multiple dimensions. The values shown depend on whether you're in HTTP or Security mode.

**HTTP mode:**

- **Source IP Addresses** — The IPs sending the most requests to your zone
- **User Agents** — The most common User-Agent strings
- **Hosts** — The hostnames receiving the most traffic
- **Paths** — The URL paths receiving the most traffic
- **Countries** — The countries the traffic originates from
- **Source ASNs** — The Autonomous Systems sending the most traffic

**Security mode (additional panels):**

- **Managed Rules** — Cloudflare-managed WAF rules that fired, with hit counts (for example, DotNetNuke - File Inclusion - CVE:CVE-2018-9126, Oracle WebLogic - Deserialization - CVE:CVE-2020-14882, Command Injection, XSS HTML Injection, SQLi)
- **Rate Limit Rules** — Your Rate Limiting rules that fired, with hit counts
- **Firewall Rules** — Your Custom Firewall rules that fired, with hit counts

When you see a particular IP, country, path, or rule dominating a panel, click the value to filter the entire Analytics view to that dimension. This is the fastest way to pivot from "what's happening?" to investigating a specific source or rule match.

**Sampled Logs (Security Mode)**

In Security mode, scroll to the Sampled Logs panel near the bottom of the Analytics tab. This panel shows up to 15 individual firewall events from the selected time range and filters — each entry corresponds to a single request that was logged or blocked.

Each row shows: Date, Action taken (log / block), Country, IP address, Service (firewallCustom / firewallManaged).

Service indicates which detection layer matched: `firewallCustom` (your Custom Firewall rule fired) or `firewallManaged` (a Cloudflare-managed rule fired).

![Sampled Logs table in the Analytics tab showing firewall events with Date, Action taken, Country, IP address, and Service columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_analytics_sampled_logs.png)

Click the chevron at the start of a row to expand it and see the full per-request detail, grouped into three sections:

- **Matched service** — Service, Action taken, Ruleset, Rule
- **Request analyses** — WAF Attack Score, WAF SQLi Attack Score, WAF XSS Attack Score, and WAF RCE Attack Score. Each score is from 1 to 99. A lower score is more suspicious: 1 means the request is almost certainly malicious, and 99 means the request is likely clean. These ranges match the score classes shown in the dashboard: Attack (1–20), Likely attack (21–50), Likely clean (51–80), and Clean (81–99). A score of 100 means the request wasn't scored. To match suspicious requests, use a low threshold, for example `cf.waf.score le 20`.
- **Request details** — Ray ID, Country, Referer, Path, IP address, User agent, Method, Query string, ASN, HTTP Version, Host

![Expanded Sampled Logs row in the Analytics tab displaying Matched service, Request analyses with WAF scores, and detailed request information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_analytics_sampled_logs_expanded.png)

For a continuous stream of full log events outside this sampled view, see [Configure Logpush and Logpull for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_logs.htm&release=264.0.0&type=5 "Stream B2C Commerce eCDN request, security, and Page Shield logs to your own storage or observability platform (Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk), or download recent logs on demand, all from the Logs tab on the Configure Zone screen in Business Manager.").

**I Don't See This Tab**

If you don't see the Analytics tab or the HTTP / Security toggle described in this guide, ask your admin or your Salesforce representative to enable the new Configure Zone screen for your instance. The Analytics timeline chart and HTTP/Security toggle are part of the new LWC Configure Zone screen, not the legacy slider-based interface.

#### See Also

- [SLAS Best Practices](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-best-practices.html)