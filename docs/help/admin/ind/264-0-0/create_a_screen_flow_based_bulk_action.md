---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd78b9a9b9ed43c84b9ff159def9d7e7bac847cbcf0adc397fef17b66c8b44db
title: Create a Screen Flow-Based Bulk Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_screen_flow_based_bulk_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_screen_flow_based_bulk_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fd56949858ce06faeacc8fe269574621fe917ac422b29ebfde115dd7fe1a1ae
description: To perform actions on multiple prospects in the Actionable List Members component, you can create a screen flow-based bulk action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Screen Flow-Based Bulk Action

To perform actions on multiple prospects in the Actionable List Members component, you can create a screen flow-based bulk action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8012e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8012e72 ">To create a screen flow-based bulk action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8012e72 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

To create a screen flow-based action, see [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US). Create two variables with the API names almRecordIds and referenceRecordIds in the flow to store the values passed from the Actionable List Members component. To create a variable, see [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&type=5&language=en_US). Review these considerations when you create the variables.

- Select the **Record** data type.
- To store multiple values of the same data type or records of the same object, select **Allow multiple values (collection)**.
- Select the **Actionable List Member** object for the almRecordIds variable because the variable stores the record IDs of the selected prospects in the Actionable List Members component.
- Select the target object of the actionable list for the referenceRecordIds variable because the variable stores the reference records IDs of the selected prospects. For example, if the target object of the actionable list is Account, then select Account.
- To make the variables available for input and output, select **Available for input** and **Available for output**.