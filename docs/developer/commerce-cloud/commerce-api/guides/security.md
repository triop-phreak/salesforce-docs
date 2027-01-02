---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438182b00c8d260039a0b51d5128839f0b3d8f781ced4e633dcf7c04318ef8b6
title: Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/security.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df2239f4ba06230a95e6b42b01065c54dda3a8547aaf1604a2a571d453e559a5
products:
  - B2C Commerce
---
# Security

Ensuring data privacy and trusted access to ecommerce systems is a critical part of the B2C Commerce platform. All interactions with the B2C Commerce API must be fully authenticated and authorized.

## Headless Commerce Security Features

B2C Commerce provides authentication, authorization, and availability features for headless commerce.

### Authentication

Authentication is about validating identity to make sure that the client (for example, a PWA Kit storefront) is who it says it is. An administrator provisions an API client with a secret (think of it like a password). The client uses the secret to request an access token. The API gateway authenticates the client’s identity based on the access token.

### Authorization

Authorization is about validating access to a particular resource and making sure that the client has permission to perform certain tasks. An administrator provisions an API client with scopes that assign permissions to the client. The API client specifies a set of scopes when requesting an access token. The API gateway performs authorization on the basis of the access token. For more information, see [Authorization](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/authorization.md).

### Availability

Availability ensures that a service remains up and running. Availability is implemented for headless commerce using DoS protection, API rate limiting, and eCDN controls on authentication traffic. For API quota limits, see [Rate Limits](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/throttle-rates.md). For platform DoS and DDoS protection, see [Denial-of-Service Protection in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_denial_of_service_protection.htm&type=5). For bot management and credential-stuffing controls, see [Bot Management](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html).

Starting with B2C Commerce 26.10, Production exposes a SCAPI zone for Commerce API traffic. Edit custom rules, rate-limiting rules, and IP access lists on that zone in Production Business Manager (**Administration > Sites > Embedded CDN Settings**), without opening a support case. The zone is shared by Development, Staging, and Production. It doesn't appear in Business Manager or in the CDN API on Development or Staging. Scope each rule by the org ID in the URL path, for example `/organizations/{organizationId}/`. Some platform-managed rules are visible and locked, including an allowlist for valid Managed Runtime (MRT) to SCAPI traffic that skips custom, rate-limiting, and managed WAF checks. Managed WAF isn't a customer control on this zone. For the control matrix, see [SCAPI Zone](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-scapi.md).

Use these proactive controls that are available today:

- **SLAS private client and Strict Client Auth.** Mitigate credential stuffing against private-client SLAS flows. See [SLAS Best Practices](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-best-practices.md) and [Private SLAS Client Use Cases](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-private-client.md). Public clients ignore Strict Client Auth.
- **Passwordless login.** Prefer passwordless shopper authentication (OTPs or passkeys) when your storefront supports it. It offers protection against phishing and brute-force password cracking. See [Passwordless Login](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-passwordless-login-overview.md).
- **Leaked Credentials Detection.** Use the `cf.waf.credential_check.*` fields on storefront login and on SLAS login. Detection scans HTTP Basic credentials in the `Authorization` header and in storefront form fields. OCAPI Shop `POST /dw/shop/{version}/customers/auth` also submits HTTP Basic credentials and is served on the storefront zone, not the SCAPI zone. Existing integrations that still call this deprecated endpoint can use the same detection fields there. For SLAS login, add a rate-limiting rule on the SCAPI zone. For OCAPI login, add a rate-limiting rule on the storefront zone. Use the `block` action rather than a Challenge action for both SLAS and OCAPI login. See [eCDN Custom Rules](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-custom-rules.md) and [eCDN Rate Limiting Rules](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rate-limiting-rules.md).
- **Anomaly detection.** Salesforce creates a login anomaly detector in Log Center for each realm. Turn on its alerts for an early warning of credential stuffing. The detector doesn't block login attempts. See [Manage Anomaly Detectors in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_anomaly_detectors.htm&type=5).
- **Restrict SCAPI to Managed Runtime traffic.** Starting with B2C Commerce 26.10, enable **Managed Runtime SCAPI Request Identification** on each instance whose shopper traffic reaches SCAPI through Managed Runtime, including Composable Storefront and Storefront Next. Managed Runtime attaches the SCAPI Identity Header to the requests it makes. You add the block rule on the SCAPI zone **Security Rules** tab. Scope it to that instance's org-specific path segment and to Shopper API paths (`/shopper`), so Admin API and B2C CLI calls aren't affected, and place it directly after that instance's allow rule. Use `block`, not a challenge action, and run the rule in `log` mode first. Enabling the switch alone doesn't stop direct Shopper API calls. This control closes the Managed Runtime bypass path only. See [How do I restrict SCAPI to Managed Runtime traffic?](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html#how-do-i-restrict-scapi-to-managed-runtime-traffic), [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-request-identification.html) for Composable Storefront, and [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-scapi-request-identification.html) for Storefront Next.

## The Shared Responsibility Model

As a B2C Commerce customer, you’re responsible for providing security for your custom head, including both the presentation and BFF layers, since the custom head runs on your infrastructure and application stack. Make sure that you’re willing and able to take on this responsibility. Building, hosting, and maintaining high-traffic public-facing applications can be extremely challenging.

Salesforce is responsible for providing security for the API endpoints exposed to your custom head and the B2C Commerce platform on which your commerce resources are hosted. For Managed Runtime SCAPI Request Identification, Salesforce provides and rotates the SCAPI Identity Header secret and the allow rule on the SCAPI zone. You own the block rule, its exclusions, and monitoring, along with rate limiting and your other bot controls.

Availability ensures that a service remains up and running. Availability is implemented for headless commerce using DoS protection, API rate limiting, and the eCDN controls described in [Availability](#availability).

## General Security Best Practices

Follow all general good security principles when developing for headless commerce, for example, defense-in-depth and secure defaults. Implement maximum protection for your sites against security threats using the best practices described in [General Security Best Practices](https://help.salesforce.com/s/articleView?id=cc.b2c_general_security_best_practices.htm&type=5).

Use secure design and coding practices during implementation. We recommend reviewing the resources provided by the Open Web Application Security Project (OWASP). OWASP is an online community that provides articles, methodologies, documentation, tools, and technologies for web application security.

## B2C Headless Security Best Practices

Follow B2C security best practices when developing your headless commerce architecture.

**warning:** In addition to implementing the B2C security best practices described here, you’re also responsible for implementing security on your own front-end infrastructure as part of the shared responsibility model.

### Least Privilege

Follow the principle of least privilege to give API clients, users, applications, systems, and other components only the minimum privilege level they need to do their jobs. Implement the least privilege principle when you provision an API client in Account Manager. Also apply least privilege when an API client requests a JWT access token from Account Manager. When a client calls an API, the API gateway performs authorization on the basis of the access token.

As described in [Authorization](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/authorization.md), the B2C Commerce headless model uses OAuth scopes to define permissions for API Clients. As part of the API Client provisioning process, your administrator specifies both Allowed Scopes and Default Scopes for that API Client. When requesting a JWT access token, your API client can request a set of scopes to be included in the JWT access token.

If the API client doesn’t request any scopes, the scopes specified in the Default Scopes section are included in the JWT access token returned to the API client. If the API client does request scopes, and those scopes are provisioned in the Allowed Scopes for the API Client, the requested scopes are included in the JWT access token. Apply the least privilege principle when you provision an API client in Account Manager. For example, if an API Client requires only access to the Catalogs API, provision only scopes related to the Catalogs API for that client.

Don’t provision scopes for other APIs for that client since additional scopes give the client more privilege it needs. Similarly, if an API Client requires only read access to the Products API, don’t configure the API client with the read/write scope for the Products API. A scope that ends with `.rw` specifies both read and write access, while a scope that doesn’t end with `.rw` specifies only read access.

The following example shows the scopes provisioned for an API client that is configured with read/write access to the Catalogs API and read-only access to the Products API.

```text
sfcc.catalogs.rw sfcc.products
```

Apply least privilege when an API client requests a JWT access token from Account Manager. For example, an API client is provisioned with access to both the Catalogs API and Products API. If the API client requires only the Products API, the API client asks only for that scope in the access token. If the API client later wants to call the Catalogs API, the client can request the Catalogs scope.

## Secure Rendering of API Response Data

SCAPI returns stored data as-is, without HTML encoding or sanitization. This is standard behavior for JSON REST APIs — the API is context-neutral and cannot anticipate how consumers render data.

When rendering API response data in HTML, apply context-appropriate output encoding to prevent cross-site scripting ([XSS](https://owasp.org/www-community/attacks/xss/)).

## Next Steps

For details about how to maintain performance, scale, and security for headless commerce applications, refer to the following documents.

- [Getting Started with Headless Commerce](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/WhitePaper_GettingStartedwithHeadlessCommerce_022120_V6.pdf)
- [Headless Commerce Implementation Guide](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/B2CCommerceHeadlessImplementation_WhitePaper__052220_FINAL.pdf)
- [B2C Commerce Security, Privacy, and Architecture](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/commerce-cloud-security-privacy-and-architecture.pdf)
- [Salesforce B2C Headless Commerce Node.JS SDK](http://salesforcecommercecloud.github.io/commerce-sdk)
- [Bot Management](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html)
- [Denial-of-Service Protection in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_denial_of_service_protection.htm&type=5)
- [SLAS Best Practices](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-best-practices.md)
- [Passwordless Login](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-passwordless-login-overview.md)
