---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3488bafba4e778373198c93a86c55fa69ea730770352f22ffaaea23a1963b97
title: Set Up the Auto Assign Milestone Owner Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_the_auto_assign_milestone_owner_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_the_auto_assign_milestone_owner_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0999ee4b7558885477d25e91b349dcc3ba905dbe6b4050a0e6f8520a9f312621
description: Configure the Auto Assign Milestone Owner flow so that milestone owners are assigned automatically when you create a connection application.
products:
  - Energy and Utilities
release: "264"
---
# Set Up the Auto Assign Milestone Owner Flow

Configure the Auto Assign Milestone Owner flow so that milestone owners are assigned automatically when you create a connection application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70016e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70016e63 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70016e63 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70016e63 ">To build the program-to-entitlement decision matrix in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70016e63 ">BRE Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the **Auto Assign Milestone Owner** flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note To manage the program-to-entitlement mapping in one place, create a decision matrix in Business Rules Engine and reference it from the flow. This provides the flexibility to fetch the owner dynamically based on specific inputs. This requires the BRE Designer add-on license.
3. Click **Save As** to create a flow record.
4. Enter Auto Assign Milestone Owner Override for the flow name.
5. Save your changes.
6. Activate your flow.