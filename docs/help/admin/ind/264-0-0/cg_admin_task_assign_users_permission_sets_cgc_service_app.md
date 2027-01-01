---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bf45e681707014d10d674f7ec566e2738851beefe9635ba251c2bd58377dc81
title: Assign Users Permission Sets to Use the Consumer Goods Cloud for Service App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_task_assign_users_permission_sets_cgc_service_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_task_assign_users_permission_sets_cgc_service_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69536415ce9f21351fb0e36672b6619061e007abe36f7e865e5e69dcf1307c9b
description: Assign permission sets to admins and users based on their required level of access to the Consumer Goods Cloud for Service app.
products:
  - Consumer Goods
release: "264"
---
# Assign Users Permission Sets to Use the Consumer Goods Cloud for Service App

Assign permission sets to admins and users based on their required level of access to the Consumer Goods Cloud for Service app.

### Required Editions

Clone the CGCloud Sales User OR CGCloud Retail Sales User Permissions set, and assign a name “CGCloud Service User”.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Service and Consumer Goods Cloud Sales and Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34090e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34090e48 ">To assign permissions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34090e48 ">Assign Permission Sets AND View Setup and Configuration.</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. To assign permission sets to the user, select these required permission sets from the Available Permission Sets list, and move them to the Enabled Permission Sets list.
    
    - Consumer Goods Cloud Service (OR) Consumer Goods Cloud Sales and Service (based on the permission sets assigned to the logged in user)
    - CGCloud Service User
    - OmniStudio User
    - Action Plans
    - Industries Visit
    - CGCloud Processing Services
    - Industries Service Excellence
    - Penny Perfect Pricing
    - OmniStudio Runtime
    - Knowledge User
4. Save your changes.