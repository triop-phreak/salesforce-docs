---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ffb9d52622fa18200b55a26b46051ef257f271f587d718bb6a2df83ba07c689
title: Send an Email with Attachments in a Record-Triggered Flow Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_send_email_with_attachments_collection_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_with_attachments_collection_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4dea2b3423c90e3f4664c97fb0dcc9f8a6009701cbb0ad67b313c9e7edab9f3
description: When your sales team is ready to send out proposal documents to the contacts involved with the opportunity, use this example flow to automatically send an email with the attachments to those contacts. This flow stores the attachment IDs in a collection variable and then passes the collection variable into the Send Email action's attachment ID collection field.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send an Email with Attachments in a Record-Triggered Flow Example

When your sales team is ready to send out proposal documents to the contacts involved with the opportunity, use this example flow to automatically send an email with the attachments to those contacts. This flow stores the attachment IDs in a collection variable and then passes the collection variable into the Send Email action's attachment ID collection field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d35986e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">To view and edit opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">
              <ul>
                <li>Read on Opportunity</li>

                <li>Edit on Opportunity</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">To upload attachments to an opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">
              <ul>
                <li>Read on ContentDocumentLink</li>

                <li>Create on ContentDocumentLink</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">To add contact roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">
              <ul>
                <li>Read on OpportunityContactRole</li>

                <li>Create on OpportunityContactRole</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35986e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

#### See Also

- [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&language=en_US)

## Upload Attachments to an Opportunity and Add Contact Roles

1. From the App Launcher, find and select **Opportunities**.
2. To upload attachments to an opportunity, find the opportunity in the opportunities related list and edit it.
3. Upload your files under Notes and Attachments (1).
    
    ![An opportunity record that shows an opportunity's contact roles and attachments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_opportunity_attachments_and_contact_roles.png)
4. To send an email to contact roles when this opportunity is updated, add them under Contact Roles (2).

## Create a Record-Triggered Flow

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
3. To trigger the flow whenever the opportunity record is updated and the opportunity is at the Proposal/Price Quote stage, complete these steps:
    1. Under Select Object, select **Opportunity**.
    2. Under Configure Trigger, select **A record is updated**.
    3. Under Condition Requirements, select **All Conditions Are Met (AND)**.
    4. Set the Stage field to equal **Proposal/Price Quote**.

## Get Content Document Links for the Triggering Opportunity

When you upload files to an opportunity, the files are linked to the opportunity record via the ContentDocumentLinks object. Use the Get Records element to get all the content document links associated with the opportunity record that triggers the flow.

1. Add a Get Records element to the record-triggered flow.
2. For the label, enter Get Content Document Links.
3. For the object, select **Content Document Link**.
4. Under Filter Content Document Link Records:
    1. Under Condition Requirements, select **All Conditions are Met (AND)**.
    2. Set the Linked Entity ID field to equal **Triggering Opportunity ID** | **Opportunity ID**
5. Under How Many Records to Store, select **All Records**.
6. Under How to Store Record Data, select **Automatically store all fields**.
    
    ![A Get Records element that retrieves all contact document links associated with the triggering opportunity and stores them.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_get_contact_doc_links.png)

## Create a Text Collection Variable to Store Attachment IDs

1. To create a new resource, go to the Manager tab in the Flow Builder toolbox, and then click **New Resource**.
2. From the Resource Type dropdown menu, select **Variable**.
3. In the API Name field, enter ContentDocumentIDs.
4. From the Data Type dropdown menu, select **Text**.
5. Select **Allow multiple values (collection)**.
6. Save your changes.

## Iterate over Every Content Document Link and Assign the Attachment ID to a Collection Variable

1. Add a loop element after the Get Records element.
2. For the label, enter Iterate Over Content Document Links.
3. Set the Collection Variable to **Content Document Link from Get Content Document Links.**
4. Add an assignment element so it's triggered for each iteration of the loop.
5. In the label field, enter Add Document ID to Collection.
6. To set the variable value:
    1. Under Variable, select **ContentDocumentIDs**.
    2. Under Operator, select **Add**.
    3. Under Value, select **Current Item from Loop Iterate Over Content Document Links** | **Content Document ID** | **Latest Published Version ID{!Iterate\_Over\_Content\_Document\_Links.ContentDocument.LatestPublishedVersionId}**
        
        ![AN assignment element that assigns the latest published version ID to the content document IDs variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_iterate_over_content_doc_links.png)

## Get the Opportunity ID for the Opportunity Contact Roles Associated with the Triggering Opportunity

1. Add a Get Records element after the Iterate Over Content Document Links loop element.
2. For the label, enter Get Opportunity Contact Roles.
3. For the object, select **Opportunity Contact Role**.
4. Under Filter Opportunity Contact Role Records:
    
    1. Under Condition Requirements, select **All Conditions are Met (AND)**.
    2. Set the Opportunity ID field to equal **Triggering Opportunity ID** | **Opportunity ID**.
    3. Under How Many Records to Store, select **All Records**.
    
    1. Under How to Store Record Data, select **Automatically store all fields.**

## Create a Text Collection Variable to Store the Email Addresses of the Contact Roles

1. To create a new resource, go to the Manager tab in the Flow Builder toolbox, and then click **New Resource**.
2. From the Resource Type dropdown menu, select **Variable**.
3. In the API Name field, enter ContactEmailAddresses.
4. From the Data Type dropdown menu, select **Text**.
5. Select **Allow multiple values (collection)**.
6. Save your changes.

## Iterate over Every Opportunity Contact Role and Assign the Email Address to a Collection Variable

1. Add a loop element.
2. For the label, enter **Iterate Over Opportunity Contact Roles**.
3. Set the Collection Variable to **Opportunity Contact Role from Get Opportunity Contact Roles**.
4. Add an assignment element so it's triggered for each iteration of the loop.
5. For the label, enter Add Contact Email Addresses to Collection.
6. To set the variable value:
    1. Under Variable, select **ContactEmailAddresses**.
    2. Under Operator, select **Add**.
    3. Under Value, go to **Current Item from Loop Iterate Over Opportunity Contact Roles > Contact ID > Email ID{{!Iterate\_Over\_Opportunity\_Contact\_Roles.Contact.Email}}**
        
        ![An assignment element where the contact role email ID is assigned to the contact email addresses variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_iterate_over_contact_roles.png)

## Send Email with Attachments to Opportunity Contacts

1. Add a Send Email action after the Iterate Over Opportunity Contact Roles loop element.
2. For the label, enter Send Email to Contacts.
3. Under Recipient Addresses, select **ContactEmailAddresses**.
4. For the Subject, enter the text Please review your proposal documents.
5. For the Body, enter the rich text Hello! Please review these proposal documents for the {$Record.Name} deal. Thank you!
6. Under Rich-Text-Formatted Body, select **True**.
7. In the Attachment ID Collection field, select **ContentDocumentIDs**.
    
    ![The send email action that includes a rich text body and an attachment ID collection variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_send_email_action_with_attachment_id_collection.png)
8. Save the record-triggered flow.
9. Activate the flow.
10. Move the opportunity with the uploaded attachments to the Proposal/Price Quote stage.
    
    All the contact record roles associated with the opportunity receive an email after the opportunity moves to the Proposal/Price Quote stage.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)
    
    Important After migrating flows, always review and reconfigure the Send Email action to reference the new record IDs in the target Salesforce org. This step prevents broken references and makes sure that email delivery functions correctly after migration.