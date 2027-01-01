---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9912eaad7340d71634f043c38a4b6d4abdc2196cb1f905fb332f0b428ddbeca2
title: Configure Pay, Edit, and Delete Payment Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_payeditand_delete_payment_actions_619451.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_payeditand_delete_payment_actions_619451.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc0749d98d3e7a908ff5b4f080e9e2f5067d44dc4ca7fc85b329e92e60f080d2
description: Configure your org with custom settings for Pay, Edit, and Delete payment actions. These settings specify which payment details statuses show each payment action.
products:
  - Insurance
release: "264"
---
# Configure Pay, Edit, and Delete Payment Actions

Configure your org with custom settings for **Pay**, **Edit**, and **Delete** payment actions. These settings specify which payment details statuses show each payment action.

For example, you configure a custom setting so that the **Pay** button appears only for payment details that are **Open** or **Approved**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249168e58">
              <p style="margin-bottom:0;">Payment Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249168e64">
              <p style="margin-bottom:0;">Custom Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249168e70">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Payment Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e58 ">
              <p style="margin-bottom:0;">Pay</p>
            </td>

            <td data-label="Custom Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e64 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">PayButtonDisplayStatuses</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e70 ">
              <p>Issue payment on the payment detail record.</p>
              <p style="margin-bottom:0;">Configure the <strong class="uicontrol">PayButtonDisplayStatuses</strong> custom setting to show the <strong class="uicontrol">Pay</strong> button only for payment detail records with certain statuses, such as <strong class="uicontrol">Open</strong> or <strong class="uicontrol">Approved</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Payment Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e58 ">
              <p style="margin-bottom:0;">Edit</p>
            </td>

            <td data-label="Custom Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e64 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">EditButtonDisplayStatuses</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e70 ">
              <p>Edit values in a payment detail record.</p>
              <p style="margin-bottom:0;">Configure the <strong class="uicontrol">EditButtonDisplayStatuses</strong> custom setting to show <strong class="uicontrol">Edit item</strong> in the payment action dropdown menu only for payment detail records with certain statuses. For example, let users edit unpaid payment detail records, not paid ones. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Payment Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e58 ">
              <p style="margin-bottom:0;">Delete</p>
            </td>

            <td data-label="Custom Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e64 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DeleteButtonDisplayStatuses</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249168e70 ">
              <p>Delete a payment detail record.</p>
              <p style="margin-bottom:0;">Configure the <strong class="uicontrol">DeleteButtonDisplayStatuses</strong> custom setting to show <strong class="uicontrol">Delete item</strong> in the payment action dropdown menu only for payment detail records with certain statuses. For example, let users delete unpaid payment detail records, not paid ones.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to **Insurance Configuration Setup**, click **Manage**.
3. Click **New**.
4. Configure a custom setting for the **Pay**, **Edit**, or **Delete** payment action.
    
    - For **Name**, enter a descriptive name based on which button display statuses you're configuring. For example, to configure display statuses for the **Pay** button, enter **PayButtonDisplayStatuses**.
    - For **Setup Value**, enter the payment detail statuses that show this payment action. Separate values with a comma. For example, for **PayButtonDisplayStatuses**, enter New,Open,Authority Approved,Ex Gratia Approved.
        
        - The setup value must be the API name of the status.
        - Use the provided list of default API names for these statuses: New, Open, Paid, Payment Pending, Cancelled, Stopped, Voided, Closed W/O Pay. There are no restrictions on defining the API name if you plan to create a status other than the ones covered in this list.
    
    ![The Insurance Configuration Setup Edit UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_insconfigsetup_paybuttondisplay.png)
5. Confirm that the user interface lets users click the new payment action for the correct payment detail statuses.
    
    If a claim's **Financials** tab doesn't show the action for the correct statuses, clear the session cache and reload the page.
    
    Make sure that individual payment details show the action for the correct statuses, and that the action dropdown at the top of the page shows the action only if it applies to all the selected payment details.
    
    ![Multiple payment details selected with an option to pay them all](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_multiselect_800.png)

Users who process claims can select the payment action if selected claim payment details have statuses that match the ones in the custom setting.

![An open payment detail with options to edit, delete, or request approval](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_800.png)