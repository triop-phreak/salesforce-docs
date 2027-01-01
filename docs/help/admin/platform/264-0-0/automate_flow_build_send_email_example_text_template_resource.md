---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 279bcc434dc00f500a507e9ab5fdf4e6482ef2ffdb6ae733b3891cbb52ea5067
title: Send an Email Using a Text Template Flow Resource Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_send_email_example_text_template_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_example_text_template_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17d8e71e361c2813883e926c605b08307eb2f0108749ea97f91b1da97f1c0ae
description: Use the Send Email action to send an email to your customers each time the status of their order changes using a text template flow resource. For example, your sales reps don't have time to keep sending emails to customers to update them on their orders. You want to email the customers automatically with a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send an Email Using a Text Template Flow Resource Example

Use the Send Email action to send an email to your customers each time the status of their order changes using a text template flow resource. For example, your sales reps don't have time to keep sending emails to customers to update them on their orders. You want to email the customers automatically with a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d219181e59"> User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219181e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219181e59 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219181e59 ">To create or update an order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219181e59 ">
              <ul>
                <li>Read on Order</li>

                <li>Create on Order</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you're following along in an existing flow, make sure the Send Email action version is set to 1.0.1.

Create the flow that sends an email to your customer.

## Create the Flow

Create the flow that sends your email.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    - From the Automation app, click , then click **New** | **Triggered** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered** | **Record-Triggered Flow**.
3. Configure the Start element.
    1. For Object, click **Order**.
        
        Order is selected because that's the type of record that triggers the flow.
    2. For Trigger the Flow When, select **A record is created or updated**.
    3. In the Set Entry Conditions section, for Field, click **Status**. For Operator, click **is Changed**. For Value, enter **True**.
        
        A record is updated is selected, and this entry condition is added, because we want the flow triggered each time an order's status is updated.
    4. Use the default values for the other fields.

## Create and Configure the Text Template

Create and configure the Text Template resource in your flow.

1. In your flow, click ![Open Toolbox icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_open_toolbox.png).
    
    The flow Toolbox opens.
2. Click **New Resource**.
3. For Resource Type, click **Text Template**.
4. For API Name, enter EmailBody.
5. Enter the email body content as Dear User, Thank you for your recent purchase! The status of your order has changed to.
6. Insert the order status to the email body. Click **Insert a resource...** | **Triggering Order** | **Status**
7. Finish the email body. Enter If you have any questions or need further assistance, please do not hesitate to contact us. Best regards, Your Sales Team

## Configure the Send Email Action and Rest of Flow

Configure the Send Email action within your flow and finish setting up your flow.

1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Action**.
2. In the search bar, enter Send Email, and then click **Send Email**.
    
    For more information about the Send Email action, see [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&release=264.0.0&type=5 "Use the Send Email action in Flow Builder to send emails to individual recipients, apply email templates, add attachments, and optionally log emails to related records' activity timelines. For bulk email to audience segments, use the Send Email Message element instead.").
3. For Label, enter Email Order Status Update and use the default API name, Email\_Order\_Status\_Update.
4. For Recipient Addresses, click **Triggering Order**, click **Account ID** and then click **Account Email**.
    
    For this example, we created a custom Account Email field on the Account object.
5. Click **Compose Email Content**.
6. For Subject, enter the text Update on your order!.
7. For Body, select **Search Resources** from the dropdown and then search for and click **EmailBody**.
8. For the Rich-Text-Formatted Body value, click **True**.
9. Save and name the flow.
10. To make sure that the flow works as expected, debug and test it by using different scenarios.
11. To start sending emails, activate the flow.
    
    ![A record-triggered flow with a configured Send Email action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_send_email_with_text_template.png)

The flow sends an email to your customers each time the status of their order changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important After migrating flows, always review and reconfigure the Send Email action to reference the new record IDs in the target Salesforce org. This step prevents broken references and makes sure that email delivery functions correctly after migration.