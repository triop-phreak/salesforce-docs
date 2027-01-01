---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c339f94a86428a21a8f99649529a72fca969bfc3e4f445e1696964ea1ba70d25
title: Update User Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_update_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_update_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7752542238d12d32f2b6f261182c66605306832d9e36b41f80b173157c611c2
description: Add email and mobile send tracking to contact and lead pages to continue configuration of Sales and Service Cloud for Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Update User Page Layouts

Add email and mobile send tracking to contact and lead pages to continue configuration of Sales and Service Cloud for Marketing Cloud Connect for Marketing Cloud Engagement.

The Sales or Service Cloud admin performs this task to update the page layouts for contacts and leads to include Marketing Cloud Connect functionality.

1. In the Salesforce CRM org click **Setup**.
2. Enter Users in the Quick Find box and select **Users** under Build > Customize.
3. Click **Page Layouts**.
4. Under User Page Layouts, click Edit next to User Layout.
5. Scroll down to view the Additional Information section of the user page layout.
6. Drag **Marketing Cloud Engagement for AppExchange Admin** from the palette to the Additional Information section of the user page layout.
7. Drag **Marketing Cloud Engagement for AppExchange User** to the same section.
8. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note The Marketing Cloud Connect managed package includes page layout elements that are no longer needed and can be deleted if desired.

- @deprecated / et4ae5.Defauot\_MID
- @deprecated / et4ae5.ExactTarget\_OAuth\_Token
- Default Marketing Cloud Page / et4ae5.Default\_ET\_Page
- Marketing Cloud Username / et4ae5.ExactTargetUsername
- Valid Marketing Cloud Admin / et4ae5.ExactTargetAdmin
- Valid Marketing Cloud User / et4ae5.ExactTargetUser

![Configure CRM - Step 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---3-4-configure-crm.png)

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)