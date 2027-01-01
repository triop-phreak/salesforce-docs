---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d6d44d839e48feaab75194c605fa7d041561f044ab3f08f91e000e9be3f648c
title: Deliver Added Functionality Through Permission Set Licenses to Existing Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_gtm_psl_versioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_gtm_psl_versioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d99181bf60c5025df3a6a1ccc5496faaeb629a6b8348614f646bb715238ce852
description: Replace a Partner Provisionable Product (PPP) with a version that adds functionality in Permission Set Licenses (PSLs). Customers with existing offers and orders on the original product receive the added PSLs at no additional charge, and keep their entitlements. You see how many customers are affected before you confirm.
products:
  - Cross Cloud
release: "264"
---
# Deliver Added Functionality Through Permission Set Licenses to Existing Customers

Replace a Partner Provisionable Product (PPP) with a version that adds functionality in Permission Set Licenses (PSLs). Customers with existing offers and orders on the original product receive the added PSLs at no additional charge, and keep their entitlements. You see how many customers are affected before you confirm.

**Where:** This change applies to Partners using the AgentExchange Go-To-Market (GTM) app.

**Why:** With Product versioning, you can:

- Deliver added functionality to existing customers by adding PSLs to a Product, with no additional charge and without sending a new offer.
- Keep existing entitlements in place until you confirm the change.

Use Product versioning only to add functionality to an existing Product. To sell new PSLs, create a new PPP and sell it through the standard offer and order process. New customers who want the expanded Product also purchase it through the standard Offer and Order process.

Every replacement Product is a superset of the original. It includes all of the original licenses plus the additional ones, and it can't remove any.

**How:** You can replace a Product in either of two ways in the GTM app. From the **Provisionable Products** tab, open the Product that you want to replace and click **New Version** (1). Or, from the list view, click the row action menu next to the Product's status and select **New Version**.

Then, in the **Create a New Version** window, select a replacement Product from the same Partner term set (2) and click **Next** (3). In the **Review and confirm** window, review the customer impact (4), acknowledge the impact (5), and click **Confirm** (6).

After you confirm, the original product's status changes to Deprecated, and a blue banner on its detail page links to the replacement. Salesforce reprovisions customers in the background. This process can take a few minutes. When reprovisioning finishes, subscriber admins assign the new PSLs to users.

![Partner Provisionable Product page, Create a New Version modal, and Review and confirm modal, showing six numbered steps to replace a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_gtm_ppp_versioning.png)

#### See Also

- [_ISVforce Guide_: Create a New Version of a Partner Provisionable Product](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-psl-versioning.html)