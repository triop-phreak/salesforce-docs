---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 716019c8496aa35cab16a074314236e666720fbffc31d221ab6b6a41010d749f
title: Map a Mobility Sales Organization to a User (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assigning_a_user_to_a_sales_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assigning_a_user_to_a_sales_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b847fa4a0f374b7ec96d254af898efa539d1defd469e564c5309f7b62a6aebf
description: Assign users to the relevant mobility sales org so that your users can sync data from the assigned mobility sales org in the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Map a Mobility Sales Organization to a User (Enhanced Model)

Assign users to the relevant mobility sales org so that your users can sync data from the assigned mobility sales org in the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36743e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36743e61 ">To add users to a mobility sales org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36743e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for a user, go to the User Page Layout section, and then select **Page Layout Assignment**.
2. Select **User Page Layout**.
3. Select **Edit Assignment**.
4. Change the page layout assignment for the user profile to User Custom Layout.
5. Save your changes.
6. In Fields & Relationships, set the field-level security.
    
     
    | Field | Access Level |
    | --- | --- |
    | Mobility Sales Org | Visible |
    | Sales Organization | Visible |
    | Language Postfix | Read-Only |
7. Save your changes.
8. From Setup, in the Quick Find box, enter Users, and then select **Users**.
9. For the user that you want to assign to a sales organization, click **Edit**.
10. In the Additional Attributes section, select the relevant sales organization and mobility sales org.
    
    The system populates the values in the Sales Organization and Mobility Sales Org dropdown lists from the Picklist Values set.
    
    The language postfix gets updated automatically.
11. Save your changes.