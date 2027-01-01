---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bbb9ccc422681a02e0d1f43fb38430183a7abc56297fbcd2216e8fdbf00cb76
title: Ask Coworker About Your eCDN Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ask_coworker_about_ecdn.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ask_coworker_about_ecdn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4294491d8828bafd7ca05b887dadf1fd9b0eeb2274388d3a4d5b9d70e35f76ad
description: Ask Coworker about your embedded CDN hostnames, certificates, and rules, and change those settings in Embedded CDN Settings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ask Coworker About Your eCDN Configuration

Ask Coworker about your embedded CDN hostnames, certificates, and rules, and change those settings in Embedded CDN Settings.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you ask Coworker about embedded CDN (eCDN) settings:

- Enable Coworker for the instance. See [Set Up Merchant Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5 "To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.").
- Make sure that your Business Manager user can open the Embedded CDN Settings module. Coworker uses your permissions. It doesn't use a separate OAuth scope.

Coworker is the Merchant Agent in Business Manager. It can answer questions about your eCDN setup. Ask about a hostname or a site, including a storefront or API hostname. Coworker maps the question to the right zone and names the zone only when that explains the answer. For example, it can tell you that a rule is on the storefront zone while Shopper Login and API Access Service (SLAS) traffic goes through the SCAPI zone.

Coworker can't change eCDN settings or purge the cache. To change a setting or purge the cache, go to **Administration** | **Sites** | **Embedded CDN Settings**.

Ask about:

- Hostnames, including whether each hostname is live and whether its certificate is valid
- Whether HTTP Strict Transport Security (HSTS) is available on the instance, and the HSTS and Transport Layer Security (TLS) 1.3 settings on a zone
- Certificates, including the expiry date, whether the certificate is eCDN-managed or self-managed, and validation or verification errors
- Security rules, including custom rules, rate-limiting rules, realm-level rules, and skip rules that let trusted IP addresses bypass the web application firewall (WAF)
- IP address lists, and whether an IP address is in a list. See [Manage IP Address Lists for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_trusted_ip_address_lists.htm&release=264.0.0&type=5 "Create named lists of trusted IP addresses or CIDR ranges to use with custom firewall rules that bypass security checks for trusted traffic on your B2C Commerce storefront.").
- Cache rules, including which paths a rule covers and which query parameters are excluded from the cache key. A cache rule doesn't set how long a response stays cached. The origin `Cache-Control` header sets that duration, and content that is rarely requested can leave the cache early. See [eCDN Cache Rules and Cache Purge](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_cache_rules_and_purge_overview.htm&release=264.0.0&type=5 "Cache rules control which content is eligible for caching at the eCDN edge, and cache purge selectively invalidates cached content by tag or path. Both capabilities are available in Business Manager for your B2C Commerce storefront.").
- Which paths or hostnames are routed to a PWA Kit or Storefront Next storefront on Managed Runtime
- Host header overrides, and the header added to requests that go to a Managed Runtime origin. Coworker shows the header name, when it last changed, and a masked value.
- Fields you can use in a rule expression. Coworker uses the fields in the rule editor. Fields that aren't in the editor, including a Bot Management score, aren't included.
- Logpush jobs, including the destination, the last delivery, and the last error
- Page Shield policies and whether the action is **Log** or **Allow**, scripts that Page Shield flags, and notification policies. See [Configure a Page Shield Policy for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm&release=264.0.0&type=5 "Set up a Page Shield policy to make sure only trusted scripts run on sensitive store pages like cart and checkout. A Page Shield policy helps detect client-side script changes and supply chain risks, and helps your B2C Commerce store comply with the Payment Card Industry Data Security Standard (PCI DSS) 4.0.1 client-side security requirements.").
- Turnstile widgets and the paths they protect. For each hostname, Coworker reports whether the worker is enabled and whether failed challenges are set to **Log** or **Enforce**. A hostname with no stored setting is treated as enabled and enforcing. A newly added hostname starts disabled and set to **Log**.
- Whether Real User Monitoring is on, and which hostnames it measures
- Speed settings on a storefront zone, including Early Hints, Brotli, HTTP/3, HTTP/2 Origin, Polish Level, and WebP. Speed settings aren't available on a SCAPI zone. See [Configure Speed Settings for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_speed_settings.htm&release=264.0.0&type=5 "Optimize B2C Commerce eCDN zone performance by enabling speed settings such as Early Hints, HTTP/3, and image compression via the Configure Zone screen in Business Manager.").
- Custom pages for **Custom Pages: 500 Class Errors**, **Custom Pages: 1000 Class Errors**, and **‘I am under attack’ Page**. See [Configure Custom Error Pages for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_custom_error_pages.htm&release=264.0.0&type=5 "Set custom HTML error pages for 500-class and 1000-class errors generated by the embedded CDN for a B2C Commerce zone, using the Configure Zone screen in Business Manager.").

For example, ask:

- Is my site set up right?
- What hostnames are on eCDN, which ones are live, and is each certificate valid?
- What is protecting my login and checkout?
- Why is this page not cached?
- Which paths go to my PWA Kit storefront?
- Do any certificates expire soon?
- Is my log export working?
- Are my scripts safe?

1. In Business Manager, click **Coworker** in the left rail, directly below **Home**.
2. Ask your question in plain language.
    
    For example, ask which hostnames are on eCDN, whether each hostname is live, and whether each certificate is valid.
3. Review the summary tables in the answer.
4. Ask a follow-up question.
    
    For example, ask for certificate status by zone, including when a certificate expires and why a certificate is pending. For a certificate that failed validation, Coworker explains the verification error. Coworker can also suggest follow-up questions.

Coworker doesn't return secrets, such as certificate private keys or Turnstile secrets. An answer about a Logpush job can include the destination path.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The same question can get a different answer in another chat. Confirm the information in Embedded CDN Settings before you act on it.

Ask these questions in English. Other languages haven't been tested.

Coworker answers from your current eCDN settings. These questions are outside that scope:

- Cipher suites on the zone, and the encryption mode between eCDN and your origin
- Mutual TLS for staging or code upload
- Whether crawling is allowed in `robots.txt`
- Real User Monitoring metrics, such as page-load time
- Traffic, bots, and attacks

#### See Also

- [Set Up Merchant Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5 "To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.")
- [Embedded CDN Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn_overview.htm&release=264.0.0&type=5 "Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that accelerates site performance and content delivery. The eCDN serves content from locations close to your shoppers for fast response times, and supports web application firewall (WAF) and HTTP Strict Transport Security (HSTS).")