---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce42097ce8c3f0d5b4b002938fc81dad4dc72ba2a92ac08c12c311f330f1ab3e
title: Send and Log Your Email Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_send_email_log_your_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_log_your_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0be90f5babb85b7021de78a6bc327ead41b1f56a4050e09f165ee9648e0c7c18
description: This example uses the Send Email action to send and log an email to a contact. Your sales reps might forget to email your customer when an opportunity's stage is updated, so you want to email the customer and log it automatically with a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send and Log Your Email Example

This example uses the Send Email action to send and log an email to a contact. Your sales reps might forget to email your customer when an opportunity's stage is updated, so you want to email the customer and log it automatically with a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d374525e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d374525e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d374525e59 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d374525e59 ">To create or update an opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d374525e59 ">
              <ul>
                <li>Read on Opportunity</li>

                <li>Create on Opportunity</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you're following along in an existing flow, make sure the Send Email action version is set to 1.0.1.

Create the flow that sends and logs an email to your customer when an opportunity's stage is updated.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    - From the Automation app, click **New** | **Triggered** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered** | **Record-Triggered Flow**.
3. Configure the Start element.
    1. For Object, click **Opportunity**.
        
        Opportunity is selected because that's the type of record that triggers the flow.
    2. For Trigger the Flow When, select **A record is updated**.
    3. In the Set Entry Conditions section, for Field, click **Stage**. For Operator, click **is Changed**. For Value, click **True**.
        
        A record is updated is selected, and this entry condition is added, because we want the flow triggered each time a opportunity record's stage is updated.
    4. Use the default values for the other fields.
4. Add and configure a Get Records element.
    
    This setup gets the contact that's related to the opportunity record and brings it into the flow.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Get Records**.
        
        The Get Records configuration panel opens.
    2. For Label, enter Get Opportunity Contact and use the default API name Get\_Opportunity\_Contact.
    3. For Object, search for and click **Opportunity Contact Role**.
    4. In the Filter Email Template Records section, for Field, click **Opportunity ID**. For Operator, click **Equals**. For Value, click **Triggering Opportunity**, and then click **Opportunity ID**.
    5. Use the default values for the other fields.
5. After the Get Records element, add and configure an Action element. The action element is used to send and log the email.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Action**.
        
        A list of available actions opens.
    2. In the search bar, enter Send Email, and then click **Send Email**.
        
        For more information about the Send Email action, see [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&release=264.0.0&type=5 "Use the Send Email action in Flow Builder to send emails to individual recipients, apply email templates, add attachments, and optionally log emails to related records' activity timelines. For bulk email to audience segments, use the Send Email Message element instead.").
    3. For Label, enter Send Opportunity Update Email and use the default API name, Send\_Opportunity\_Update\_Email.
    4. Click **Compose Email Content**.
    5. For Subject, enter the text Opportunity Update Notification.
    6. For Body, enter the email body content as Dear Valued Customer, Your purchase is one step closer to your doorstep! If you have any questions or need further assistance, please do not hesitate to contact us. Best regards, Your Sales Team
    7. For the Recipient ID value, click **Opportunity Contact Role from Get Opportunity Contact**, click **Contact ID**.
        
        This step sets the email recipient to the contact related to the opportunity record that triggers the flow when it gets updated.
    8. For the Log Email on Send value, click **True**.
        
        This step allows Salesforce to log the email to the contact you specified for Recipient ID.
6. Save and name the flow.
7. To make sure that the flow works as expected, debug and test it by using different scenarios.
8. To start sending emails, activate the flow.
    
    ![A flow with a configured Send Email action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_elements_send_email_action_log_email.png)

The flow sends an email to the contact of an opportunity record when the stage is updated and logs the email.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important After migrating flows, always review and reconfigure the Send Email action to reference the new record IDs in the target Salesforce org. This step prevents broken references and makes sure that email delivery functions correctly after migration.