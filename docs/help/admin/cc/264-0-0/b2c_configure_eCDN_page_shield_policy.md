---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdbd93953f96aa137945ab9151ff6e1d11faf287e9d134ede8c120c5c4d9017b
title: Configure a Page Shield Policy for an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_eCDN_page_shield_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6196f24ba234c36a5154096f171ef0d6ab153c65fdd5ee03aed50ce4b39a4dc8
description: Set up a Page Shield policy to make sure only trusted scripts run on sensitive store pages like cart and checkout. A Page Shield policy helps detect client-side script changes and supply chain risks, and helps your B2C Commerce store comply with the Payment Card Industry Data Security Standard (PCI DSS) 4.0.1 client-side security requirements.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure a Page Shield Policy for an eCDN Zone

Set up a Page Shield policy to make sure only trusted scripts run on sensitive store pages like cart and checkout. A Page Shield policy helps detect client-side script changes and supply chain risks, and helps your B2C Commerce store comply with the Payment Card Industry Data Security Standard (PCI DSS) 4.0.1 client-side security requirements.

A zone supports up to 5 Page Shield policies, including policies that use the Log action. A policy applies only to the pages that its expression matches. If more than one Allow policy matches a page, a script loads only if every matching policy allows it. Where you can, make the expressions non-overlapping. A Log policy doesn't block resources.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning Page Shield policies are allowlists, not blocklists. When a policy uses the Allow action, every script and resource on the matching pages that isn't in the policy is blocked. An incomplete policy can stop your storefront from loading. Page Shield can't block a single script or hostname. To stop one script from loading, remove it from your page code or tag manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Page Shield isn't available on SCAPI zones. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Page Shield policies help detect client-side script changes and potential supply chain risks on storefront pages. These controls are frequently used to support PCI DSS 4.0.1 client-side security monitoring requirements. The Page Shield Policies tab is part of the Configure Zone screen; for the full set of zone security controls, see [eCDN Zone Security Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_security_rules.htm&release=264.0.0&type=5 "Use the Security Rules tab on the Configure Zone screen to protect a B2C Commerce embedded CDN (eCDN) zone with web application firewall (WAF) managed rulesets, realm and zone security rules, custom firewall rules, and rate limiting. Learn what each control does, which zone types are eligible, and how traffic from trusted sources bypasses security checks.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Locate the zone you want to configure, and select **Configure Zone** from the dropdown menu.
    
    ![Configure Zone dropdown menu for a Proxy Zone in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_configure_zone.png)
4. Select the Page Shield Policies tab, and then select **New Policy**. To switch to a different zone from this tab, select another name from the Zone dropdown menu.
    
    ![Page Shield Policies tab in Business Manager Embedded CDN Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_shield_policy_tab.png)
5. Enter a policy name. For example, "PCI Policy for Payments.”
6. (Optional) If you want the policy to be active when you save it, select **Enable Policy Upon Saving**. If you’re not ready to activate the policy yet, create it first, and then when you’re ready, return to the Page Shield Policies tab and enable your policy from the list.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)
    
    Warning Don't select **Enable Policy Upon Saving** when you create an Allow policy in production. Save the policy with the Log action first. Validate it, and then turn it on.
7. Enter a policy expression using the visual dropdown interface to select a field, operator, and value. To add conditional logic, use the **And** or **Or** buttons. To manually enter the expression, click **Edit Expression**. For example, create an expression that targets a particular set of pages with payment scripts:
    
    The expression decides which pages the policy applies to. A narrow expression limits the pages that the policy covers. For example, set **URI Path** to **Equals** and enter `/checkout`. A broad operator, such as **Contains**, or a site-wide expression applies the allowlist to more pages than you intend.
    
    Page Shield matches the expression against the URL after any URL rewrites. A policy for `/checkout` doesn't match a page that a rewrite serves at `/en-US/checkout`. Match the path as it exists after rewrites. The Field, Operator, and Value dropdowns can't build an expression for a locale prefix. Click **Edit Expression**, and then enter an expression such as `ends_with(http.request.uri.path, "/checkout")`. That expression matches every path that ends with `/checkout`, including locale prefixes, so it is broader than **URI Path** **Equals** `/checkout`. **URI Path** doesn't include the query string, so `/checkout?step=2` matches a policy for `/checkout`.
    
    1. From the Field dropdown menu, select **URI Path**
    2. From the Operator dropdown menu, select **Equals**.
    3. For the Value field, enter a page name. For example, `/checkout` or `/cart`.
    4. Select **Or**.
    5. For the new expression, repeat steps a through c for any other pages where you have payment scripts.
    
    ![New Page Shield Policy in Business Manager Embedded CDN Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_shield_policy_expression.png)
8. Select the trusted scripts that can load on the pages the expression matches. When the policy action is Allow, these scripts are the only scripts allowed to load on those pages. Any script that you don't select is blocked.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note When allowing inline scripts to execute, you have two main options. Use a nonce (number used once) or unsafe-inline. Here’s a quick overview to help you decide:
    
    - Nonce is ‌effective against user-generated cross-site scripting (XSS) attacks, especially in older tech stacks. Modern stacks often have built-in protections. However, nonce doesn't protect against rogue code from GTM containers.
    - Unsafe-inline provides similar protection to nonce in this context, given the low XSS risk on payment pages where user-generated content (UGC) isn’t present.
    - Limit dependencies on payment pages to align with PCI DSS goals. Use unsafe-inline and, if necessary, unsafe-eval, with allow-listing of third-party dependencies for continuous monitoring and alerting. Or, continue using nonce and implement a site-wide Page Shield policy with the Log action for monitoring and alerting to meet PCI DSS requirements.
9. From the Action dropdown menu, select **Log** or **Allow**.
    
    1. **Log** (monitor only): Log resources that the policy doesn't list, and block nothing. Use Log to see what an Allow policy would block before you enforce it. Violation logs report resources that aren't covered by the policy.
    2. **Allow** (enforce allowlist): Block every script and resource on the matching pages that the policy doesn't list. Use Allow only after you validate the policy with Log. Allow policies also log a violation for each blocked resource.
    
    Before you select **Allow**, complete the checks in [Before you switch a policy to Allow](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm&release=264.0.0&type=5).
10. Click **Save**.

B2C Commerce integrates all policy additions and violations with the [Log Center](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-pci-4-compliance.html#view-violation-logs), establishing a clear audit trail as required by PCI. View logs of who added policies and see violation logs when untrusted scripts attempt to run on protected pages

To set up Page Shield notifications, use the [CDN Zones API](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-pci-4-compliance.html#step-3-set-up-notifications-and-view-violation-logs).

**Before you switch a policy to Allow**

- Run the policy with the Log action in production long enough to cover normal traffic and campaigns.
- Review the violation logs in [Log Center](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-access-violation-logs.html). Filter on Service Type `ecdn` while the policy is still using Log. [Log Center keeps these logs for 14 days](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-pci-4-compliance.html#page-shield-limitations), so review them during that period. For a longer history, use [Logpush](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-logpush.html). Add every legitimate resource to the policy. Include payment providers, tag managers, analytics, chat, consent, and A/B testing.
- After you switch to Allow, test critical shopper journeys on desktop and mobile, including in-app browsers. Cover the home page, the product detail page, the login page, cart, checkout, and payment.
- Don't switch a policy to Allow during a code freeze or a peak traffic period.

**Roll back a policy**

If pages stop loading scripts after you set a policy to Allow, then open the Page Shield Policies tab. To roll back, switch the policy back to **Log**. Open the actions menu for the policy, select **Edit**, set **Action** to **Log**, and click **Save**. Continue monitoring, add the missing scripts to the policy, and then switch to **Allow** again.

**Troubleshoot a storefront that stopped loading scripts**

If the storefront stopped loading scripts after you turned on a policy, then look for these signs:

- The browser console shows a message such as `Refused to load the script because it violates the following Content Security Policy directive`.
- The response includes a `Content-Security-Policy` header.
- Violation entries appear in Log Center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you see more than one `Content-Security-Policy` header, check whether your storefront code, a Managed Runtime or PWA Kit app, or your own CDN also sets one. eCDN adds its header and doesn't remove the others. The browser enforces every header. This applies to every storefront zone. To change a header that doesn't come from the Page Shield policy, update it at its source.

To recover, see [Roll back a policy](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm&release=264.0.0&type=5).

#### See Also

- [B2C Commerce Security Model](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_security_model.htm&release=264.0.0&type=5 "Salesforce B2C Commerce security is a partnership between Salesforce and our B2C Commerce customers. Trust is our top value at Salesforce. We're committed to delivering the highest standard in system availability, performance, and security.")