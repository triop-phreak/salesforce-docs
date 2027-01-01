---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6077f03425a9be3b1afb49bdc455520de4de3e81ffc141f0cf7143bb6e05d101
title: Important Notes and Limitations for Share Preview Links in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_share_preview_link_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d32accf5eee4c4f1d8011b3a328c34c910b8105f0cc67c3b2bc55d8ebf726e09
description: Before you share a storefront preview link, learn how link expiration, browser sessions, environments, and supported storefronts affect the preview.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Important Notes and Limitations for Share Preview Links in B2C Commerce

Before you share a storefront preview link, learn how link expiration, browser sessions, environments, and supported storefronts affect the preview.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Link Expiration and Browser Sessions

- A preview link has a fixed expiration time that you set when you generate it. After the link expires, you can’t reuse it. To extend a preview, generate a new link from Page Designer.
- If the link expires while someone is browsing, the storefront returns to its normal state on the next page load. The transition happens on the next navigation, so there’s no abrupt interruption.
- When you open a preview link, the preview context applies to your current browser session. If you open the same site in another tab in the same browser, that tab also shows the preview content.
- If you open a second preview link in the same browser, it replaces the first preview. You can’t view two preview configurations at the same time in the same browser.
- If you open the site in an incognito or private window, the window creates a new session and doesn’t show the preview content.
- To view multiple previews side by side, open each link in a separate incognito or private window.
- The preview remains active until the link expires. To exit preview mode immediately, open an incognito or private window to browse the site in its normal state. If the browser session persists, the preview can remain after you close and reopen the browser.

## Environments, Scope, and Security

- Share Preview links work only on sandbox, development, and staging environments, not on production storefronts. This restriction prevents preview configurations from affecting real shoppers.
- Composable Storefronts (Storefront Next and PWA Kit) are supported. SiteGenesis and other non-composable storefronts aren’t supported.
- The preview context applies to the entire storefront, not to individual pages. Stakeholders can go to any page and see the preview experience.
- A preview link captures the preview settings (effective date, customer groups, and source code) when you generate it.
- Anyone with the link can view the preview. The viewer doesn’t need a Business Manager login or Salesforce credentials, and doesn’t need to belong to your company.
- The link is self-contained and carries all the information that’s needed to apply the preview. It contains a signed, time-limited JSON Web Token (JWT) that Business Manager generates. The token encodes the effective date, customer group IDs, source code, site ID, and expiration.
- No one can modify the token or extend it past its expiration. The token doesn’t contain personally identifiable information (PII).

#### See Also

- [Share a Preview Link of Your Storefront in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link.htm&release=264.0.0&type=5 "Share a preview of your storefront with stakeholders before your changes go live. Generate a link that shows the storefront for a specific date, customer group, or source code. Stakeholders can open it in any browser without a Business Manager login.")
- [Generate and Share a Storefront Preview Link in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_task.htm&release=264.0.0&type=5 "Configure preview settings, generate a preview link, and share it with stakeholders so they can see your Composable Storefront as it appears under those settings.")