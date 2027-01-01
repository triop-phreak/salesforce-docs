---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b0a1379d72af1960fdf71f37b98c9962947b4114be115ade6e74e78d406f0ab
title: Set Field-Level Security to Enable Creation of the Analytics for Manufacturing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_set_fls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_set_fls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 540635d52c9036f236fe7bebb121bb29d4238443f2098c78939d54afa17f39de
description: Before you create the Analytics for Manufacturing app, make sure that the Analytics Integration User profile has access to all fields used in the app.
products:
  - Manufacturing
release: "264"
---
# Set Field-Level Security to Enable Creation of the Analytics for Manufacturing App

Before you create the Analytics for Manufacturing app, make sure that the Analytics Integration User profile has access to all fields used in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Manufacturing Cloud enabled.</td></tr></tbody></table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find search box, enter the name of the object whose field-level security you want to edit.
3. Select the object, then select **Fields & Relationships**.
4. Select the field you want to edit, then select **Set Field-Level Security**.
5. For the Analytics Cloud Integration User profile, select **Visible**, and click **Save**.
6. Repeat Steps 5 and 6 for all the fields you want to use.
7. Refresh your browser cache.
    
    You can now create the Analytics for Manufacturing app.