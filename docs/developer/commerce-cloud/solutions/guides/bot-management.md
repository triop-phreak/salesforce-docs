---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66d9ed59df6cf44551354b3830c1b4679360c2eaa60c5f516e1b7780b3a7ff22
title: Bot Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/solutions/guides/bot-management.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/bot-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2cc440f46e065a55ab84aa009481aeabd7584cc04a2e0e14e02ed8c7a8e653a
products:
  - B2C Commerce
---
# Bot Management

Successful bot protection and management for Salesforce B2C Commerce storefronts is a shared responsibility between Salesforce and our customers. These frequently asked questions cover key topics related to our product offering, bot management strategies, and implementation best practices, helping to make sure we gain a common understanding of our shared responsibility.

## Product Offering

**What is the Salesforce B2C Commerce approach to bot management?**

Bot protection efforts by B2C Commerce are focused primarily on maintaining the availability, stability, and performance of our multi-tenant commerce platform. When gaps are identified or issues arise related to bot management, we promptly take action to maintain the availability of the platform.

B2C Commerce offers tools and extensibility within the platform to protect customer origins, and customers own the monitoring and tuning of the controls to protect against bots on a continuous basis. Our approach is to provide customers with configurable options to protect their origins from bots by using our embedded Content Delivery Network (eCDN). This solution gives customers the extensibility to stack another CDN, or use a third-party bot management solution that provides fine-grained control for identifying and controlling bots, according to their unique needs.

**Why doesn’t Salesforce B2C Commerce provide a bot protection solution out-of-the-box?**

When it comes to bot detection and subsequent action, each customer’s business strategy, CDN setup, and sales pattern is unique. A bot protection solution that is too strict or falsely recognizes bots as malicious might work for one customer but could be disruptive for another customer. Therefore, we refrain from identifying which bots are good or bad, and we don’t determine whether certain traffic is allowed to make purchases on our commerce platform.

At B2C Commerce, our approach is to provide customers the configurability to protect their origins against bots via our embedded CDN. Customers also have the extensibility to stack another CDN or use a third-party bot management solution of their choice.

## Bot Management Strategy

**Can I choose a bot management strategy that allows sales to both human shoppers and bots?**

B2C Commerce doesn’t identify bots as good or bad, nor do we suggest whether certain traffic is allowed to make purchases on our commerce platform. Our customers have the flexibility to adopt the bot management strategy that aligns with their business needs.

However, regardless of the bot management strategy, we recommend certain best practices so that bots don’t overwhelm customer origins and our multi-tenant platform. These best practices include regulating the flow of traffic to a customer storefront by following [Traffic Management Best Practices](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/traffic-management-sk.md), conducting load tests to understand the constraints of the storefront, configuring rate limits and firewall rules to block unwanted traffic, and, for Composable Storefront or Storefront Next on Managed Runtime, restricting SCAPI to Managed Runtime traffic. See [How do I restrict SCAPI to Managed Runtime traffic?](#how-do-i-restrict-scapi-to-managed-runtime-traffic).

For more information about steps to make sure you have a successful flash sale, see [Bot Mitigation Best Practices for Flash Sales](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/bot-mitigation-sk.md) and [Launching a Successful Flash Sale](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-flash-sale-sk.md).

**Can non-malicious crawler traffic cause performance problems even when request rates look normal?**

Yes. Not every bot problem is a purchasing-abuse problem. Well-behaved crawlers, such as search indexers, AI crawlers, and feed fetchers, generally honor robots.txt and aren’t trying to check out. But they can still exhaust a customer origin purely through the volume and cost of the pages they request. Request cost isn’t uniform. Certain URL patterns, such as uncached pages, search and category grids that combine many refinements into one result set, and pages that fan out into many internal calls, can be far more expensive to render than a typical page. When a crawler discovers a large or effectively unbounded space of these URLs (for example, a page that accepts many combined filter or category values), it can generate a continuous stream of the most expensive request the storefront produces, saturating origin resources even though the aggregate request rate appears normal.

As a best practice, identify your most expensive, least-cacheable URL patterns as part of load testing, make sure those patterns aren’t needlessly crawlable or indexable (using robots.txt, noindex, and canonical URLs), and improve their cacheability where possible. Bounding these patterns in storefront code, for example by capping how many filter or category values a single request can combine, removes the cost at the source regardless of who requests the page.

When many different IPs request the same expensive pattern, per-client rate limiting might not help, because each client stays under the threshold while the aggregate still overwhelms the origin. In that case, apply a control keyed on the request pattern itself (such as a Managed Challenge or a block on the expensive URL class) rather than on client identity or request velocity. Deploy such rules in log or monitor mode first to confirm that they match the intended traffic before you enforce them.

**When should I consider a third-party bot management solution?**

Many factors determine whether a third-party bot management solution is warranted. If a sale event meets the following criteria, consider using a third-party solution.

- **Crawler traffic.** Most traffic patterns involve some amount of crawler traffic, such as marketing bots, product restock checkers, feed fetchers, and so on. This traffic usually hits category pages, product detail pages, and Product-Variation calls. At times, the hit rate (requests per second) of crawler traffic becomes substantial, consuming valuable processing seconds and hindering the user experience for human shoppers. Typically, customers can manage crawler bots with effective rate limiting at the CDN layer. However, sometimes crawler bots generate enough IPs to evade even the most effective rate limit radars, warranting the use of a specialized bot mitigation solution.
- **Discounted high-resale products.** Sale items with a high resale value include \*\*\*\* limited release shoes, celebrity branded items, and in general, merchandise that is highly promoted presale. Malicious bots try to buy as much highly sought after inventory as possible during a flash sale, maximizing chances for hefty resale profits. This situation makes it much more challenging for human shoppers to complete purchases.
- **Business requirements.** A business requirement might limit the sale of an item to one per shopper or household. This requirement also means limiting bot sales to one successful transaction, if any. Typically, bots try to overwhelm a site and maximize the number of successful checkouts.
- **General popularity or hype.** The hype surrounding a particular line of apparel or shoes, or perhaps a single product in limited release can be substantial. Hype almost always attracts sophisticated bots, and typically, warrants working with a third-party bot mitigation partner to stop them.

**What third-party solutions does B2C Commerce recommend for enhancing security against advanced bots?**

B2C Commerce provides a robust partner ecosystem on the [LINK Marketplace](https://www.salesforce.com/products/commerce-cloud/partner-marketplace/), our Technology Partner Program. Partners like PerimeterX and Datadome provide pre-built cartridge integrations for B2C Commerce. In scenarios where customers are concerned about fraudulent orders, customers can also subscribe to fraud prevention services like Cybersource or Forter. We recommend that customers do their due diligence and choose a solution that meets the needs of their sale event, and then, enable that solution according to the best practices recommended by the partner.

**Why should I consider deploying a stacked CDN configuration?**

For better control, increased visibility, and more flexibility in security configurations for shopper traffic versus bot traffic, customers can deploy a stacked CDN configuration. In some cases, customers migrating to B2C Commerce might already have a contract with a third-party CDN provider, offering the features and configurations that are specific to their business needs. In other cases, customers might want to enable features that are not available out-of-the-box from the B2C Commerce embedded CDN. In these scenarios, choose to stack a third-party CDN in front of the B2C Commerce eCDN.

**Are there any disadvantages of stacking a third-party CDN in front of the B2C Commerce eCDN?**

A stacked CDN will change the view of traffic to lower CDNs. For example, some protection capabilities, such as the Web Application Firewall (WAF), the firewall, rate limiting, geo IP blocking, and so on, might result in false positives. To avoid these false positives and unintentionally blocking traffic, customers can add the IP address ranges for the third-party CDN to the B2C Commerce eCDN trusted IP list. To adequately protect customer web origins, we strongly recommend that customers enable protection capabilities at the third-party CDN stacked in front of B2C Commerce eCDN.

**Can customers use only a third-party CDN and request removal of the B2C Commerce eCDN?**

Customers can use the CDN of their choice by stacking it in front of the B2C Commerce eCDN. However, even when stacking another CDN, traffic must pass through the B2C Commerce eCDN to make sure there is a single point of entry into our infrastructure. The B2C Commerce eCDN is an embedded feature that’s required for platform functionality, and it provides availability and security benefits.

With traffic flowing through the embedded CDN, B2C Commerce can help to control and protect customer origins from bots, bad actors trying to subvert customer controls, and distributed denial-of-service (DDoS) attacks. The embedded CDN helps us to assist customers during incidents, provides observability into site performance, and protects the B2C Commerce infrastructure.

## Implementation Best Practices

**What are the configuration best practices for flash sales?**

For detailed information about hosting a successful flash sale, see [Bot Mitigation Best Practices for Flash Sales](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/bot-mitigation-sk.md) and [Launching a Successful Flash Sale](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-flash-sale-sk.md). In addition, follow [Traffic Management Best Practices](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/traffic-management-sk.md) to regulate the flow of traffic coming into customer origins.

**What are some configuration best practices for the outermost CDN in a stacked CDN setup?**

In a stacked CDN setup, B2C Commerce eCDN protection capabilities, such as the Web Application Firewall (WAF), the firewall, rate limiting, geo IP blocking, and so on, are effectively bypassed. In this scenario, we strongly recommend that customers enable these capabilities at the outermost CDN that’s stacked in front of the B2C Commerce eCDN.

The outermost CDN should also monitor malformed URLs and block them at the outset. Add the CDN and other legitimate IP ranges in the allowlist for the B2C Commerce eCDN. Customers with a specialized bot management solution should implement that solution at the third-party CDN (outermost CDN) to regulate the flow of traffic flowing into the B2C Commerce eCDN and origin. Use secret headers at the outermost CDN to make sure that incoming requests are routed through the correct zone in the outermost CDN.

**What are the ways of deploying third-party bot solutions on B2C Commerce?**

Customers can deploy third-party bot solutions at the origin by using cartridges or at the stacked CDN level (outermost edge). Some customers choose to deploy at both layers, implementing a defense-in-depth strategy.

Bot detection and mitigation at the origin by using cartridges requires consumption of resources at the B2C Commerce application layer. When choosing this strategy, take into account the volume of traffic and the characteristics of the sale event.

On the other hand, blocking bots at the edge (by using a stacked CDN, or otherwise) regulates the traffic flowing into the eCDN and prevents resource exhaustion at the origin. However, this strategy requires following stringent best practices to avoid subversion.

**For bot management, what are customers responsible for compared to Salesforce B2C Commerce?**

Successful bot management requires multiple approaches and a defense-in-depth strategy, including many different tools, configurations, and best practices. This defense-in-depth strategy requires a shared responsibility model between Salesforce and our customers.

To help protect customer origins, B2C Commerce provides multiple features out-of-the-box with our embedded CDN. However, customers are responsible for configuring firewalls on our eCDN so that legitimate traffic from known IP addresses (such as proxies, stacked CDNs, and so on) is allowed, and traffic from other sources is blocked or challenged. Customers are also responsible for turning on the eCDN managed Web Application Firewall (WAF) rules to protect against OWASP top 10 attacks.

For flash sales, customers should evaluate the characteristics of the sale event and consider implementing specialized bot management solutions. If storefronts experience performance issues, customers should identify individual pages or controllers that are under attack and protect those paths with a custom rule that uses a Managed Challenge action for browser page requests. Customers should use rate-limiting rules for API or AJAX calls, because those callers can't solve a challenge.

On a continuous basis, customers should analyze traffic patterns and call formats to their origin to identify malformed URLs that are hitting their origin. Customers should also identify their most expensive or least-cacheable URL patterns and confirm that those aren’t needlessly crawlable, since high-volume crawler traffic against expensive pages can exhaust an origin even without any malicious intent. Customers can use third-party bot monitoring tools or CDNs stacked in front of the B2C Commerce eCDN. After customers identify unwanted traffic, Salesforce B2C Commerce teams can help implement custom firewall rules to block or challenge this type of traffic.

For Managed Runtime storefronts, Salesforce provides and rotates the SCAPI Identity Header secret and the allow rule on the SCAPI zone. Customers own the block rule on that zone, its exclusions, and monitoring. See [How do I restrict SCAPI to Managed Runtime traffic?](#how-do-i-restrict-scapi-to-managed-runtime-traffic).

The Salesforce B2C Commerce team is responsible for monitoring the availability of our multi-tenant commerce platform. B2C Commerce will enforce rate limits, firewall rules, and other protective controls on a routine basis to maintain the availability of our platform.

When faced with volumetric attacks with impact to availability or performance, B2C Commerce implements mitigations—such as rate limiting, managed challenges, or blocking access—to prevent bad actors from continuing their attacks, with as little impact to legitimate shoppers as possible, often none at all. When credential stuffing or account takeover activity is detected, B2C Commerce implements mitigations—such as rate limiting, managed challenges, or blocking access—to protect shopper accounts and the platform, with as little impact to legitimate shoppers as possible, often none at all.

**How do I protect Commerce API (SCAPI) traffic?**

Starting with B2C Commerce 26.10, SCAPI traffic has its own eCDN zone, separate from storefront zones. This separation matters for headless and PWA Kit implementations, where clients call SCAPI directly.

On the Production instance, configure custom rules, rate-limiting rules, and IP access lists for that zone in Business Manager (**Administration > Sites > Embedded CDN Settings**). No support case is required. IP access lists are on Realm Security Rules and can allow or block traffic.

Open and configure the zone only on the Production instance. The zone doesn't appear in Business Manager or the CDN API on Development or Staging. There's one SCAPI zone for Development, Staging, and Production. Scope every rule by the org ID in the URL path of the expression, for example `/organizations/{organizationId}/`. A rule that isn't scoped applies to all three environments. Business Manager shows a warning banner on the Security Rules tab as a reminder.

eCDN managed WAF rules, Under Attack mode, mutual TLS (mTLS), HTTP Strict Transport Security (HSTS), hostname and certificate management, and cache rules aren't available on this zone. Cache purge by tag or path is available. The Crypto tab is read-only.

Some rules are Salesforce-managed and locked. An example is an allowlist for valid Managed Runtime (MRT) to SCAPI traffic that skips custom, rate-limiting, and managed WAF checks. Those rules are visible and not editable.

For the full control matrix, see [SCAPI Zone](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones-scapi.md). For verified-bot and leaked-credentials expression fields, see [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&type=5) and [Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&type=5).

### How do I restrict SCAPI to Managed Runtime traffic?

Starting with B2C Commerce 26.10, Composable Storefront and Storefront Next on Managed Runtime can close the path bots use to bypass the CDN and Managed Runtime and call Shopper APIs directly.

Enable the **Managed Runtime SCAPI Request Identification** feature switch in Business Manager for each instance you want to protect: Development, Staging, and Production. Managed Runtime then attaches a SCAPI Identity Header (SIH) to every request it makes to SCAPI. Salesforce generates and rotates that secret and adds a locked allow rule on the SCAPI zone's **Security Rules** tab. That tab is available when **SCAPI Zone Visibility** is enabled in Business Manager, which is on by default starting with B2C Commerce 26.10. See [SCAPI Zone](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones-scapi.md). Each allow rule is scoped to that instance's org-specific path segment.

Enabling the switch doesn't stop direct Shopper API traffic. You add the block rule on that same tab. Lock down Shopper API and SLAS traffic, not every SCAPI call. Admin APIs authenticate with Account Manager credentials, and blocking them breaks Admin API and B2C CLI use cases.

- **Scope the rule.** Use the same org-specific path segment as that instance's allow rule, and add `/shopper`. For example, **URI Path contains** the org segment and **URI Path contains** `/shopper`. An unscoped rule applies to Development, Staging, and Production. `/shopper` matches the Shopper APIs and the SLAS path and leaves Admin API paths alone. Custom APIs use `/custom/<api>/...` paths that don't contain `/shopper`, so to block one custom endpoint, use the org segment and `/custom/<api>` instead.
- **Order the rule.** Place the block rule directly after that instance's allow rule. Rules evaluate in order, so a block rule above the allow rule also blocks Managed Runtime traffic.
- **Use `block`.** Shopper API callers are API clients and can't solve a challenge, so don't use Managed Challenge.
- **Start in `log` mode.** Run the rule in `log` for at least a full business cycle (about 1-7 days), including scheduled jobs and peak hours. Review matches by path, user agent, and ASN. Look for legitimate direct Shopper API callers, such as native mobile apps, synthetic monitoring, and QA automation. OMS, ERP, and PIM integrations call Admin APIs, so the rule doesn't match them.
- **Keep exclusions narrow.** Route legitimate Shopper API callers through Managed Runtime, or exclude a specific path plus a known signal, such as a client ID or a short list of fixed IPs. Don't allowlist whole IP ranges or networks.
- **Time the switch.** Switch the action to `block` only after that review, and not during a flash sale, a holiday code freeze, or another peak window.
- **Plan a rollback.** Set the block rule back to `log`, or disable it, before you turn off the feature switch. After you enforce the rule, watch for a spike in SCAPI-zone blocks or 403 responses, for example with Log Center anomaly detection.

This control closes the Managed Runtime bypass path for Shopper API traffic. It doesn't replace rate limiting, WAF rules, or other bot mitigation.

Salesforce provides the secret, rotation, and the allow rule. You own the block rule, its exclusions, monitoring, and your existing rate-limit, WAF, and bot controls.

- [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-request-identification.html) for Composable Storefront
- [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-scapi-request-identification.html) for Storefront Next

**Under what conditions should customers enable the Under Attack mode in Business Manager?**

Under Attack mode presents a challenge to every unique visitor to storefront pages before they're allowed to see the storefront. Under Attack mode doesn't challenge Open Commerce API (OCAPI) Shop, Data, Meta, and Batch requests (`/dw/shop`, `/dw/data`, `/dw/meta`, `/dw/batch`), the OCAPI token endpoint (`/dw/oauth2/access_token`), or Dynamic Imaging Service URLs (`/dw/image`). Server-to-server or app calls to other storefront paths, such as custom controllers, are challenged and fail while Under Attack mode is on. Under Attack mode isn't available on the SCAPI zone, so calls to your SCAPI hostname aren't affected. During an attempted distributed denial-of-service (DDoS) attack, use this mode only as a last resort to stop the attack. For attacks that target specific paths, create a custom rule with a Managed Challenge action instead of enabling Under Attack mode for the whole zone. See [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&type=5).

### How can I protect login against credential stuffing and account takeover (ATO)?

Credential stuffing targets every authentication surface B2C Commerce exposes: the SFRA `Account-Login` controller, OCAPI `/customers/auth`, and SLAS `/oauth2/login` and `/oauth2/authorize`. Each surface returns clear success and failure signals that attackers use to validate stolen credential lists.

Harden SLAS authentication:

- Follow [SLAS Best Practices](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-best-practices.html), including [Strict Client Auth](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-best-practices.html#strict-client-auth) and [passwordless login](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-passwordless-login-overview.html).
- Use a [SLAS private client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-private-client.html) wherever the app can securely store a client secret (full-stack or backend-for-frontend architectures). Private clients authenticate with `Authorization: Basic <base64(client_id:client_secret)>`.
- Enable **Strict Client Auth** on private clients. It requires the `x-slas-client-auth` header (Base64 `client_id:client_secret`) on every `/login` and `/authorize` request. Missing or invalid headers return 401. Public and PKCE clients ignore this header, so don't assume it protects public-client flows.
- Offer [passwordless login](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-passwordless-login-overview.html) when your storefront supports it. Passwordless login verifies identity without a password and helps protect against phishing and brute-force password cracking.

Detect leaked and stuffed credentials at the edge with eCDN custom (firewall) rules. Leaked Credentials Detection fields include `cf.waf.auth_detected`, `cf.waf.credential_check.password_leaked`, `cf.waf.credential_check.username_leaked`, `cf.waf.credential_check.username_and_password_leaked`, and `cf.waf.credential_check.username_password_similar`. Detection scans storefront form-field logins and HTTP Basic credentials in the `Authorization` header, so you can use these fields on storefront login (for example, `/Account-Login`), on SLAS login (for example, `/shopper/auth/v1/organizations/{organizationId}/oauth2/login`), and on OCAPI Shop login (`POST /dw/shop/{version}/customers/auth`).

SLAS login typically arrives on the SCAPI hostname (`{shortcode}.api.commercecloud.salesforce.com`), not the storefront zone. Apply equivalent expressions to SLAS login paths. OCAPI is deprecated, and existing integrations still call `POST /dw/shop/{version}/customers/auth`. That call submits shopper credentials as HTTP Basic in the `Authorization` header and arrives on the storefront zone. Apply the leaked-credentials fields on that zone. See [eCDN Custom Rules](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-custom-rules.html) and [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&type=5).

Example custom rule for storefront login, with the `managed_challenge` action:

```
(http.request.uri.path contains "/Account-Login" and cf.waf.credential_check.password_leaked)
```

Don't apply `js_challenge`, `legacy_captcha`, or `managed_challenge` to SLAS login or to OCAPI `POST /dw/shop/{version}/customers/auth` unless the client can present the challenge to the shopper. Both are API surfaces and can't serve an interactive challenge. For leaked-credentials matches on those logins, use a rate-limiting rule with the `block` action (HTTP 429). Start the rule with the `log` action, monitor matching traffic, and then switch to an enforcement action.

Rate-limit authentication endpoints. eCDN rate-limiting rules separate the **rule expression** (when to evaluate) from the **counting expression** (what increments the counter), so you can count only failed logins:

- **Rule expression:** matches `/login` POST requests
- **Counting expression:** `/login` POSTs with 401 or 403 response codes
- **Threshold:** 5 requests per minute, characteristic `ip.src` (or `cf.unique_visitor_id` for NAT or stacked-CDN environments)
- **Action:** `managed_challenge` for storefront login; `block` for SLAS login and for OCAPI `/customers/auth`

For field descriptions, see [eCDN Rule Expression Fields](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-rule-expression-fields.html). For characteristics and SLAS action guidance, see [eCDN Rate Limiting Rules](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-rate-limiting-rules.html) and [Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&type=5).

**How can I stop bots from bypassing Managed Runtime and calling Shopper APIs directly?**

See [How do I restrict SCAPI to Managed Runtime traffic?](#how-do-i-restrict-scapi-to-managed-runtime-traffic). That control closes the path bots use to call Shopper APIs without going through Managed Runtime. Scope the block rule to `/shopper` so Admin APIs and B2C CLI calls stay outside it.

**How can Log Center anomaly detection give me an early warning of credential stuffing?**

Salesforce creates a login anomaly detector in Log Center for each realm. You can't change what it monitors or its thresholds. It watches failed login attempts on SLAS login (SCAPI), storefront login, and OCAPI Shop login, and it flags spikes that can indicate credential stuffing. OCAPI is deprecated, but existing integrations can still call it. The detector sends no notifications until you turn on alerting. Open the `login-ad-<realm ID>` detector, for example `login-ad-abcd`. Its description is **Auto-created login anomaly detector**. On the **Alerts** step, select **Enable Alerting**, and then choose a notification method: email (up to five addresses), Slack, Microsoft Teams, or PagerDuty. See [Manage Anomaly Detectors in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_anomaly_detectors.htm&type=5).

The detector warns you. It doesn't block login attempts. A custom login flow that rejects an attempt before the platform checks the shopper's credentials doesn't produce a signal for this detector.

When the detector flags an anomaly:

1. **Confirm.** Check eCDN Analytics and Log Center for the spike. Use the paths, hostnames, and source patterns to tell credential stuffing apart from volumetric traffic. See [Analyze HTTP and Security Traffic for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_analyze_eCDN_traffic.htm&type=5).
2. **Mitigate.** Use the available controls, such as Leaked Credentials Detection rules, rate limits, and a Managed Challenge action on storefront login paths, plus the SLAS best practices. Start the rules in `log` mode, review the matches, and then switch to an enforcement action. See [How can I protect login against credential stuffing and account takeover (ATO)?](#how-can-i-protect-login-against-credential-stuffing-and-account-takeover-ato).
3. **Escalate.** If the attack continues or you need help, open a support case. Include the time window (UTC), affected hostnames and paths, the detector alert, and the mitigations already applied. If shopper accounts appear compromised, also use [Report a Security Concern](https://security.salesforce.com/contact/).
4. **After the attack.** Reset passwords for affected accounts and revoke their sessions.

Log Center compares incoming logs with a learned baseline and flags anomalies when data meets the detector's thresholds. Results include summary cards (total anomalies, anomaly rate, and last occurrence), an actual-versus-predicted chart, and per-anomaly severity and confidence scores from 0.0 to 1.0:

- Low: less than 0.3
- Medium: 0.3 to less than 0.6
- High: 0.6 to less than 0.8
- Critical: 0.8 and higher

Open related logs from about 30 minutes before and after each anomaly. To create your own detectors, see [Set Up Anomaly Detectors in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_anomaly_detectors.htm&type=5) and [Anomaly Detection in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_anomaly_detection.htm&type=5).
