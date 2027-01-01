---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4491a522f4f45c769eb40b0b7b661ce5d566ce464f3ac5f8cc610176d4992c84
title: Create a WhatsApp Session Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_whatsapp_session_message_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536a48d378fb46b20952e6a084bbe5f0f06ad519649e320839aa8ad978ee6f7b
description: After a customer initiates a conversation, you sometimes need to respond with a custom message. A session message is an on-the-fly reply that you can send within 24 hours of the customer's message, without having to select a preapproved templated message.
products:
  - Marketing
release: "264"
---
# Create a WhatsApp Session Message

After a customer initiates a conversation, you sometimes need to respond with a custom message. A session message is an on-the-fly reply that you can send within 24 hours of the customer's message, without having to select a preapproved templated message.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75884e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75884e49 ">To create or edit content: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75884e49 ">Marketing Cloud Manager permission set AND Any CMS workspace contributor role </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75884e49 ">To publish content: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75884e49 ">Marketing Cloud Manager permission set AND A CMS workspace contributor role of Content
              Admin or Content Manager </td>

          </tr>
        </tbody>
      </table>

In this topic:

- [General Messages](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "General messages include various types of content to engage your audience.")
- [Quick Reply Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "A quick reply message includes buttons that allow recipients to respond immediately with a single tap. It is ideal for encouraging engagement through structured, predefined options.")
- [List Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "A list message displays a menu of up to 10 options, making it great for presenting users with a selection of choices (like a FAQ or product menu) without decluttering the chat history.")
- [Location Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "A location message allows you to send specific coordinates to a user, helping them find a physical storefront, event, or service point.")
- [Flow Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "A flow message guides customers through a structured interaction using a flow template created in the WhatsApp Business management console. This is ideal for complex interactions like booking appointments or collecting survey data.")
- [Sticker Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "Sticker messages help strengthen your brand or add a visual element to the conversation using static or animated stickers.")
- [Contact Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_whatsapp_session_message_types.htm&release=264.0.0&type=5 "Contact messages make it easy for customers to save your information or reach out to a specific agent by sharing contact details directly in the chat.")

1. From your CMS workspace, click **Add**, and then select **Content**.
2. In the Create CMS content window, select **WhatsApp Session Message**, and then click **Create**.
3. Specify a name and description for internal use.
4. Select the Message Type.

Note: Location, flow, sticker, and contact messages are supported only in accounts with Unified Messaging.

Proceed to the specific configuration section below that matches your selected message type.

## General Messages

General messages include various types of content to engage your audience.

1. Select the message type.
2. Configure the specific details based on your selection:
    1. Text: Specify the text body in the Header Details section.
    2. Image, Document, Video, or Audio:
        
        - Upload a file from your computer.
        - Select a file in your content workspace.
        - Select a value from a merge field.
        - Specify a public URL.
    3. For images and videos, add a caption.
    4. For audio content, provide a brief description or context.
3. Save the message.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Quick Reply Message

A quick reply message includes buttons that allow recipients to respond immediately with a single tap. It is ideal for encouraging engagement through structured, predefined options.

1. Select the message type **Quick Reply**.
2. Include up to 3 quick reply buttons.
3. Each button can have a unique action identifier, which you can use to trigger a flow.
4. Save the message.

A user can add a published message to a Marketing Cloud Next campaign flow.

## List Message

A list message displays a menu of up to 10 options, making it great for presenting users with a selection of choices (like a FAQ or product menu) without decluttering the chat history.

1. Select the message type **List**.
2. Specify the title of each section.
3. In each section, specify a title and action identifier for each item in the list.
4. Save the message.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Location Message

A location message allows you to send specific coordinates to a user, helping them find a physical storefront, event, or service point.

1. Select the message type **Location**.
2. Enter the location's name, address, and coordinates in decimal degrees.
3. Save your changes.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Flow Message

A flow message guides customers through a structured interaction using a flow template created in the WhatsApp Business management console. This is ideal for complex interactions like booking appointments or collecting survey data.

1. Select the message type **Flow**.
2. Configure the header and body to use for the session message.
3. Under Flow Details, select your WhatsApp Business Account and a flow template that you created in the WhatsApp Business management console.
4. For Flow Button Label, enter the text that appears on the button customers click to begin the flow.
5. If your template contains images, add images using public URL, merge fields, or select from CMS. Add variables using merge field.
6. To preview the flow, click View Interaction on the canvas.
7. Save your changes.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Sticker Message

Sticker messages help strengthen your brand or add a visual element to the conversation using static or animated stickers.

1. Select the message type **Sticker**.
2. In Content Details, enter a title and description.
3. Under Header, add an image. Under Body, add variables using merge field.
4. Enter the sticker’s URL.
    
    The format must be .webp. The maximum size for an animated sticker is 500 KB, and 100 KB for a static sticker.
5. In the Display Preview, review the message.
6. Save your changes.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Contact Message

Contact messages make it easy for customers to save your information or reach out to a specific agent by sharing contact details directly in the chat.

1. Select the message type **Contact**.
2. In Content Details, enter a title and description.
3. Under Header, add an image. Under Body, add variables using merge field.
4. Under All Contact Details, enter the contact’s name and phone number.
5. To add more information, such as an email address, mailing address, or birthday, click Additional Fields.
6. Enter the unique WhatsApp ID assigned by Meta to enable customers to instantly save or message the contact.
7. Save your changes.

A user can add a published message to a Marketing Cloud Next campaign flow.

## Preview a WhatsApp Session Message Variation

Use a sample recipient to preview and verify a WhatsApp session message’s content, images, personalization, language, and interactive elements before sending it. Save your changes so that the preview includes your latest edits.

1. Publish at least one segment.
2. In the message editor, click **Preview**.
3. For **Preview Source**, select **Segment (Unified Individual)**, and select a published segment and a sample recipient.
4. To provide preview data, complete the field that appears for your WhatsApp session message. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d75884e663-option">Field</th>

              <th style="vertical-align:bottom;text-align:left;" id="d75884e663-desc">Action</th>
            </tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d75884e663-option" id="d75884e676">Content Variables</th>

              <td style="vertical-align:top;" headers="d75884e663-desc d75884e676">Enter the values to use in the preview.
                <ul>
                  <li>To edit the values as JSON, click <strong class="uicontrol">View JSON</strong>.</li>

                  <li>To return to the standard fields, click
                    <strong class="uicontrol">View Editor</strong>.
                  </li>

                </ul>

              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d75884e663-option" id="d75884e700">Apex Input</th>

              <td style="vertical-align:top;" headers="d75884e663-desc d75884e700">Edit the JSON to provide values for the Apex inputs used in the WhatsApp
                session message.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d75884e663-option" id="d75884e709">Event</th>

              <td style="vertical-align:top;" headers="d75884e663-desc d75884e709">Enter values for the event data used in the WhatsApp session message.</td>

            </tr>
          </tbody></table>
5. To preview the WhatsApp session message in another language, select a language.
6. Click **Preview**.

To preview another variation, change the sample recipient and values.

## Test a WhatsApp Session Message Before Publishing

Send a WhatsApp session message to up to five test recipients to verify its personalization, media, links, buttons, and other interactive elements. You can test a WhatsApp session message in any status. Test sends count toward message credits.

Make sure that a WhatsApp Business account and WhatsApp channel are set up. For more information, see [Set Up Whatsapp in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_whatsapp.htm&type=5&language=en_US).

Before sending a session message, use a template message to start a conversation with each test recipient. After the template message is delivered, reply from each test device to establish an active conversation.

1. In the preview window, go to the **Test** tab.
2. Select a **WhatsApp Business Account** and **WhatsApp Channel**.
3. In **Test Send Mobile Number**, enter up to five mobile numbers that you can access.
4. Click **Send**.
5. For each recipient, verify that the message appears as expected and test the links and buttons.
6. When the message is ready to use in a campaign, click **Publish Now** or click **Schedule Publish**.