---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e95661860b81e3e0c86f6b5da7ef6b30f079b22c4982961e2d0e466c50bcf0e
title: Get Recipient’s Email Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_get_recipient_email_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_get_recipient_email_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4649dc2ff64a4799fbe942e6ce08a08cd5c5584a907d0bf9e3b2d81c8ec28f00
description: Retrieve the recipient’s email address from the lead record.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Get Recipient’s Email Address

Retrieve the recipient’s email address from the lead record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34758e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34758e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34758e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34758e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34758e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From the Elements panel, drag **Get Records** onto the canvas.
2. Enter a name, such as Get Lead Email, and an API name, such as Get\_Lead\_Email for the element.
3. In the Object field, select **Lead**.
4. From the Condition Requirements dropdown, select **All Conditions Are Met (AND)**.
5. Add this condition:
    
    - **Id** in Field
    - **Equals** in Operator
    - **{!$Record.ParentRecordId}** in Value
6. For How Many Records to Store, select **Only the first record**.
7. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
8. Under Select Variable to Store Lead, in the Record field, click **\+ New Resource**.
9. In the New Resource dialog:
    1. From the Resource Type dropdown list, select **Variable**.
    2. Enter an API name, such as LeadRecord for the record.
    3. From the Data Type dropdown list, select **Record**.
    4. In the Object field, select **Lead**, and then click **Done**.
10. In the Field field, select **Email**.
11. Select **When no records are returned, set specified variables to null**, and then click **Done**.
12. Connect the Start element with the Get Records element.
13. Select **Run Asynchronously** as the Scheduled Path, and then click **Done**.

Add a Get Records element to retrieve service resource ID.