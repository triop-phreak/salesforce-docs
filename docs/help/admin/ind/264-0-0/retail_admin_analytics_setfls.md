---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 582daf00012c305da5485db54c6b66487e2fc2964337d28932194c9bd7a9e2ac
title: Set Field-Level Security to Enable Creation of the Analytics for Consumer Goods App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_analytics_setfls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_setfls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b66bb9fd176c4d1589fc9eee00b5377a981cca59d4c4f3274146d68e57b26045
description: Before you create the Analytics for Consumer Goods app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.
products:
  - Consumer Goods
release: "264"
---
# Set Field-Level Security to Enable Creation of the Analytics for Consumer Goods App

Before you create the Analytics for Consumer Goods app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

If users don’t have proper field-level security permissions when they run a dataflow, the dataflow can fail. Here’s how to set [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) to enable the Analytics Integration User to see all fields used in the app.

1. In Setup, go to **Object Manager**.
2. In the Quick Find search box, enter the name of the object whose field-level security you want to edit.
3. Select the object, then select **Fields & Relationships**.
4. Select the field you want to edit, then select **Set Field-Level Security**.
5. For the Analytics Cloud Integration User profile, select **Visible**, and click **Save**.
6. Repeat Steps 4 and 5 for all the fields you want to use.
7. Refresh your browser cache.
    
    You can now create the Analytics for Consumer Goods app.