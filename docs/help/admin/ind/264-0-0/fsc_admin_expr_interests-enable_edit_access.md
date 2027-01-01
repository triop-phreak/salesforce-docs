---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d2e4d2f2b310bc7983f06a1a66b2716276783de5585cf2816ba12868f3290ea
title: Enable Edit Access to the Related Account Field on Lead (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_expr_interests-enable_edit_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_expr_interests-enable_edit_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f842d1c8bd3562a11f06c3e5fab0a3fd6d7ce1bf808a9a99b58b847c642bcd2a
description: Financial Services Cloud permission sets provide access to the Related Account field. To give a user profile access to the Expressed Interests component, add edit access to the Related Account field on Lead.
products:
  - Financial Services
release: "264"
---
# Enable Edit Access to the Related Account Field on Lead (Managed Package)

Financial Services Cloud permission sets provide access to the Related Account field. To give a user profile access to the Expressed Interests component, add edit access to the Related Account field on Lead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Create a permission set that grants edit access to the Related Account field on the Lead object.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click **New**.
    3. Enter a label, API name, and description for your permission set and click **Save**.
    4. In the Find Settings box, enter Leads, and select Leads under Object Settings.
    5. Click **Edit**.
    6. Under Field Permissions, enable edit access for Related Account and click **Save**.
2. Assign the permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click the permission set that you created that grants edit access to the Related Account field on the Lead object.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the checkbox for each user you want to assign the permission set to, and then click **Assign**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note You can only assign a permission set to active users.