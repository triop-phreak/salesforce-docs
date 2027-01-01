---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25376156d1bc605e32ed1d46f3b869fdc244c30e2bb48877a51507cbbf94719
title: Create and Assign Role to Loan Officer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_assign_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_assign_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25aaebfa7bab5c3b503351a6d6c5203b880d1d04eea2a4ab361e02a96e67bc50
description: Before a loan officer can create a customer user, they must have a role assigned.
products:
  - Financial Services
release: "264"
---
# Create and Assign Role to Loan Officer

Before a loan officer can create a customer user, they must have a role assigned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Create a loan officer role.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you already have an appropriate role defined, you can use that role instead of creating a loan officer role.
    
    1. From Setup, in the Quick Find box, enter Roles, and then select **Roles**.
    2. Click **Set Up Roles**.
    3. On the Creating the Role Hierarchy page, find the role that the loan officer role reports to and click **Add Role** beneath it.
    4. Enter a label for the new role, select the appropriate Opportunity Access, and save.
2. Assign a role to loan officers.
    1. On the Creating the Role Hierarchy page, click **Assign** next to the role you want to assign.
    2. Under Available Users Search, select **All Unassigned**.
    3. Select the desired users, click **Add**, and save.