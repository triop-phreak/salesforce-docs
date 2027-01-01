---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc002598444e8814f6567f31aee86aa4a7e6fdb3cd358ed0a17990aacbffa9e8
title: Add Complaint Status Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_update_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_update_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cce4a0348743419835ff0cf5086c60dc61b6410124f16b8ba37ccd29d3694e8
description: To indicate the status of a complaint, activate the picklist values.
products:
  - Financial Services
release: "264"
---
# Add Complaint Status Picklist Values

To indicate the status of a complaint, activate the picklist values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d307810e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d307810e60 ">To activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d307810e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. In the Quick Find box, enter Case, and then select **Case**.
3. In Fields & Relationships, select the **Status** field.
4. In the Inactive Values section, activate the **Pending**, **In Review**, and **Submitted** picklist values.
5. Repeat these steps for the Status field picklist values on the Public Complaint object.