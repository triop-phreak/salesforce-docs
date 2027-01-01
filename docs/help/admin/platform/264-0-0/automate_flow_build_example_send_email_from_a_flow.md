---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21b4bc88a25498d4666ab138bbb21f2ea19726052012298ffa7f71f4cf6b852e
title: Send an Email from a Flow Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_send_email_from_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_from_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5f477043d4b255ea7a172d09a0718503bbccbdb9532ad62a5f2c48cbede69b5
description: This example uses the Send Email action to send an email to a new contact. Your sales reps might forget to email new customers to welcome them, so you want to email the new contacts automatically with a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send an Email from a Flow Example

This example uses the Send Email action to send an email to a new contact. Your sales reps might forget to email new customers to welcome them, so you want to email the new contacts automatically with a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d233102e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233102e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233102e59 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233102e59 ">To create a contact:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233102e59 ">
              <ul>
                <li>Read on Contact</li>

                <li>Create on Contact</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you're following along in an existing flow, make sure the Send Email action version is set to 1.0.1.

View this [video](https://salesforce.vidyard.com/watch/Rj2BxhHF1NdntSmsYisACc) in a separate tab.

Create the flow that sends an email to the new contact.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    - From the Automation app, click **New** | **Triggered** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered** | **Record-Triggered Flow**.
3. Configure the Start element.
    1. For Object, click **Contact**.
        
        Contact is selected because that's the type of record that triggers the flow when it's created.
    2. For Trigger the Flow When, select **A record is created**.
        
        A record is created is selected because we want the flow triggered each time a contact record is created.
    3. For Condition Requirements, select **None**.
        
        Condition requirements narrow down when to trigger the flow. For example, you can set a condition to trigger the flow only for new contacts that live in California. But for this example, because you want the flow triggered with every new contact, no conditions are needed.
    4. Use the default values for the other fields.
4. Add and configure an Action element. The action element is used to send the email.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Action**.
        
        A list of available actions opens.
    2. In the search bar, enter Send Email, and then click **Send Email**.
        
        For more information about the Send Email action, see [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&release=264.0.0&type=5 "Use the Send Email action in Flow Builder to send emails to individual recipients, apply email templates, add attachments, and optionally log emails to related records' activity timelines. For bulk email to audience segments, use the Send Email Message element instead.").
    3. For Label, enter Send New Contact Email and use the default API name, Send\_New\_Contact\_Email.
    4. For Recipient Addresses, click **Triggering Contact**, and then click **Email**.
    5. Click **Compose Email Content**.
    6. For Subject, enter the text Welcome aboard!.
    7. For Body, enter the rich text Hello!. Then, to insert the Contact's First Name, click **Insert a resource...** | **Triggering Contact** | **First Name**.
    8. Enter the remaining email body content as Welcome to the family. Thank you for supporting our business. Sincerely, All of Us at Acme Corp.
    9. For the Rich-Text-Formatted Body value, click **True**.
    10. Use the default values for the other fields.
5. Save and name the flow.
6. To make sure that the flow works as expected, debug and test it by using different scenarios.
7. To start sending emails, activate the flow.
    
    ![A record-triggered flow with a configured Send Email action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_send_email_body_within_flow.png)

The flow sends an email to contacts that are created.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important After migrating flows, always review and reconfigure the Send Email action to reference the new record IDs in the target Salesforce org. This step prevents broken references and makes sure that email delivery functions correctly after migration.