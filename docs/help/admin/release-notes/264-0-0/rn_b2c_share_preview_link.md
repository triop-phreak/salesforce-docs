---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c077085a08107064e99791873a289e149df99b9ad4a127dddfafea87d8bdc1d
title: Share a Storefront Preview Link with Stakeholders Before Launch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_share_preview_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_share_preview_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c202373bd2765b78097fc12e53b32146ecf9c943e24768fca57993c4a94a549
description: Generate a link that shows a preview of your storefront that doesn't require stakeholders to log in to Business Manager. The preview settings that you choose are an effective date, customer group, or source code. A preview link shows the entire storefront as it appears under the settings you chose, including product availability, pricing, promotions, search results, and page content. For example, show a manager a holiday campaign on a specific date, review the VIP customer experience, or verify that a product line appears correctly on its launch date.
products:
  - Cross Cloud
release: "264"
---
# Share a Storefront Preview Link with Stakeholders Before Launch

Generate a link that shows a preview of your storefront that doesn't require stakeholders to log in to Business Manager. The preview settings that you choose are an effective date, customer group, or source code. A preview link shows the entire storefront as it appears under the settings you chose, including product availability, pricing, promotions, search results, and page content. For example, show a manager a holiday campaign on a specific date, review the VIP customer experience, or verify that a product line appears correctly on its launch date.

**Where:** This change applies to B2C Commerce storefronts built on Storefront Next and Composable Storefront (PWA Kit) in sandbox, development, and staging environments. It isn’t available in production, or in SFRA and SiteGenesis storefronts.

**How:** To share a storefront preview link in Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/app_launcher_icon.png), select **Merchant Tools**, select the site associated with your storefront, and then click **Preview**. Configure the preview settings, and click **Share**. This feature is enabled by default. The corresponding feature flag that an administrator can turn on or off is in **Administration** | **Feature Switches**. Also, developers can turn off the feature in the storefront code.

![Set the expiration date and copy the preview link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/b2c_preview_share.png)

#### See Also

- [_Salesforce Help_: Generate and Share a Storefront Preview Link in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_task.htm&language=en_US)
- [_Salesforce Help_: Important Notes and Limitations for Share Preview Links in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_limitations.htm&language=en_US)