---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b943f397f0017e8478149b83afbaaad3873efcda7f2c2ccd3985796977ad763
title: Create a Dataset Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_dataset_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_dataset_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 120a1236275267f083b2f7f89d8ca680b8fa23f0bca174f24d7b29bd67b83460
description: A decision table can decide the outcome for object records specified as dataset links. A dataset link defines a mapping between a decision table’s input fields and fields in a source object.
products:
  - Loyalty Management
release: "264"
---
# Create a Dataset Link

A decision table can decide the outcome for object records specified as dataset links. A dataset link defines a mapping between a decision table’s input fields and fields in a source object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58915e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58915e66 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58915e66 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

You can create a dataset link and specify which field in Transaction\_\_c source object maps to which field in the decision table. When the decision table is executed, Transaction\_\_c is passed as an input to the decision table.

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Select your decision table.
3. Under Dataset Links, click **New**.
4. Enter a name and description for the dataset link.
5. Select the source object **Transaction Journal**.
6. Map the input field **Product Name** in your decision table to the **Booked FareClass** field in the source object.
7. Save your changes.
8. To activate the decision table, click **Activate**.