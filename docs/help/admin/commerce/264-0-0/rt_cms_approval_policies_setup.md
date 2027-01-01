---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 488e7732442b520c2949c25752cda6a095973518f43c4c23a76921e0b8e8a471
title: Approval Policies Page Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_approval_policies_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_approval_policies_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc20141adc846ee2f8547e5a88a450498843852087541fa0f6ec9b7c3f013ad
description: View and create approval policies for Point of Sale CMS store associates.
products:
  - Commerce
release: "264"
---
# Approval Policies Page Configuration and Setup

View and create approval policies for Point of Sale CMS store associates.

The Approval Policies page can be accessed in Point of Sale CMS by going to Store Management > Associates > Approval Policies Configuration. No additional setting is required to use this feature.

To view and create approval policies:

1. Select **Create** on the top-right of the approval policies page. The following modal will appear:![Create Associate Approval Policy Modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_create_associate_modal.png)
2. Select a **Policy Feature** (for example Create Till). For information about available Policy Features, see [Policy Features](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_approval_policy_features.htm&release=264.0.0&type=5 "Configure approval policies for returns, exchanges, ASN receiving discrepancies, and other point-of-sale transactions in Point of Sale CMS.")
3. Select **Approving Roles** that can approve this policy (for example Store Associate, Senior Associate). You can select one or multiple roles.
4. Select **Save**.

Approving Roles

The selection of the roles will be determined by the custom roles that have been set in the CMS by going to **Store Management > Associates > Associate Roles**. Details on configuring custom roles can be found by referring to CMS Store Associates Custom Roles.