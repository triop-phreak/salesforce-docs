---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 016453b02ef20096df791d4284d6b8d6d86930eb0c972a2bcce326e5a7161b22
title: Set Up an Org Unit Hierarchy (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_parent_org_unit_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_parent_org_unit_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a13368f86489d5796b344281aaf86d068565e373cb74c89abbfd042f1d1fa6a
description: Add parent or child org units to an org unit to set up an org unit hierarchy.
products:
  - Consumer Goods
release: "264"
---
# Set Up an Org Unit Hierarchy (Enhanced Model)

Add parent or child org units to an org unit to set up an org unit hierarchy.

### Required Editions

Before you set up an org unit hierarchy, make sure that you have created org units.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90393e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90393e50 ">To create parent org hierarchy:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90393e50 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Org Units**.
2. Select an org unit.
3. In the Parent Org Unit Hierarchies related list, click **New**.
4. Select an org unit as the child org unit.
5. Select an org unit as the parent org unit.
    
    The sales org of the parent org unit and the child org unit must be the same.
6. Enter the validity period of the relationship, and then save your changes.

- **[Assign Users to an Org Unit (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_org_unit_users.htm&release=264.0.0&type=5)**  
    Assign users to org units to give the org units access to all stores. You can add up to 4,800 users to an org unit. You can also edit, or delete org unit users.
- **[Add Customers to Org Units (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_org_units_customers.htm&release=264.0.0&type=5)**  
    Assign a customer to an org unit to enable a business relationship between the org unit and the customer. You can add up to 4,800 customers to an org unit. You can also delete, or edit customers.