---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5304f8624f956ad18f39c5f5bee9fc5eabf6dd82e306db934ac691e2d8c10c2
title: Add Messaging to the Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/livemessage_create_console_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.livemessage_create_console_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af26cc9f6dea1d62a5da94b4c5a46efc10b6b33c1cb2be67822a79a2ff188506
description: Configure the Service Console to put all messaging tools at your team's fingertips. Add Omni-Channel, customize the Messaging Session page layout, and make the Send Message global action available. Optionally, customize the Enhanced Conversation component and add messaging components to the Service Console.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Messaging to the Service Console

Configure the Service Console to put all messaging tools at your team's fingertips. Add Omni-Channel, customize the Messaging Session page layout, and make the Send Message global action available. Optionally, customize the Enhanced Conversation component and add messaging components to the Service Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <a name="livemessage_create_console_app__d427e297"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="livemessage_create_console_app__d427e297" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
                <strong>This article applies to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
                WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
                Business, Enhanced LINE, and Bring Your Own Channel</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110344e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110344e81 ">To create or edit a console app:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110344e81 ">
                <p>Customize Application </p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110344e81 ">To create and save Lightning pages in the Lightning App Builder:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110344e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

If your org will contain both standard channels and enhanced Messaging or Enhanced Chat channels, create one Messaging Session page layout for your standard channels and another for your enhanced channels and Enhanced Chat. Enhanced channels and Enhanced Chat use different page components. In particular, they require the Enhanced Conversation page component, while standard channels require the Conversation component.

When you [activate](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US) each page, use record types to control which types of messaging sessions the page is used in. Base your record type assignment criteria on the Conversation field on messaging sessions. If the Conversation field contains a value, the session is enhanced and should use your layout for enhanced channels. If it’s empty, the session is standard and should use your layout for standard channels.

1. From Setup in Lightning Experience, enter App Manager in the Quick Find box, and then select **App Manager**.
2. Click **Edit** next to the app that you want to add Messaging to, typically your Service app.
3. Add the Omni-Channel sidebar (recommended) or utility to your console app. Service reps use the sidebar or utility to accept messages sent over Messaging channels.
    1. To add the sidebar, select **Use Omni-Channel Sidebar** on the App Options page.
    2. To add the utility, in the Utility Items section, click **Add Utility Item**, select **Omni-Channel**, and click **Save**.
4. In the Navigation Items section, move **Messaging Sessions** to the Selected Items list and click **Save**.
5. In the User Profiles section, verify that the user profiles who need access to Messaging are in the Selected Profiles list.
6. Edit the Messaging Session page layout. Service reps see this page when they’re messaging with customers.
    1. From the Object Manager in Setup, click **Messaging Session**, and then click **Lightning Record Pages**.
    2. Click the page name and then click **Edit**, or create another page that’s a clone of the default Salesforce page.
        
        Lightning App Builder opens.
    3. Drag page components onto the page. Below, we’ve suggested a list of components.
    4. Save your changes.
7. To let service reps proactively message customers in enhanced Messaging channels from any page in Salesforce, go to the Publisher Layouts page in Setup and add the Send Message global action to your global action layout. To let service reps message customers from the Salesforce mobile app, [create a layout for the app](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_messaging.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_example.png)

Example In this sample Messaging Session page layout for enhanced channels, reps can see the user details right above the conversation. From the right-hand pane, they can take a recommended action, view their after conversation work countdown, or run a flow to send a messaging component.

![Service console layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/console_sample.png)

These page components are relevant to Messaging.

- Enhanced Conversation: A real-time transcript of the messaging session. Used in enhanced Messaging channels and Enhanced Chat.
- Conversation: A real-time transcript of the messaging session. Used in standard Messaging channels.
- Related Record: Messaging User: Shows the customer’s name, messaging consent status, and other channel-specific details.
- Flow: Lets service reps run flows to send certain types of messaging components, such as time selectors, in enhanced Messaging channels and Enhanced Chat.
- Actions & Recommendations: Shows service reps a list of actions they can take.
- Next Best Action: Suggests the service rep's next action based on past activity.
- Knowledge: Lets service reps [share knowledge articles](https://help.salesforce.com/s/articleView?id=service.knowledge_send_articles.htm&type=5&language=en_US) in messaging sessions.
- After Conversation Work: Starts a timer at the end of a messaging session to give service reps a set amount of wrap-up time.

## Customizing the Enhanced Conversation Component

When you add the Enhanced Conversation component to the Messaging Session page layout, decide which actions are visible to service reps and customize other component settings.

1. In the Lightning App Builder, open the Messaging Session page layout and click the Enhanced Conversation component.
2. Configure the component properties in the Properties pane. The Enhanced Conversation component includes these editable properties, which are all deselected or blank by default.
    1. Hide transfer action: Don’t show service reps the option to transfer messaging sessions to another rep, queue, or flow.
    2. Keep tab open after transfer action: If selected, the tab stays open after a service rep transfers a messaging session. After conversation work (ACW) begins after the transfer, if ACW is enabled.
    3. Hide conference action: Don’t show service reps the option to invite other service reps to a conference.
    4. Hide emoji action: Don’t show service reps the option to send emoji.
    5. Hide quick text action: Don’t show service reps the option to send quick text.
    6. Hide flag raise action: Don’t show service reps the option to raise a flag requesting help from a supervisor.
    7. Hide file attachment action: Don’t show service reps the option to attach files.
    8. Hide messaging component action: Don’t show service reps the option to send messaging components.
    9. Hide voice message action: Don’t show service reps the option to record and send voice messages.
    10. Enter starts a new text line: If selected, a service rep can press Enter/Return to start a new line of text. If deselected, Enter/Return sends the message.
    11. Limit conversation history: Don’t show the customer’s previous messaging sessions in the Enhanced Conversation component.
    12. Blur file preview: If selected, all file preview thumbnails for files sent by an end user are blurred. Service reps are protected from seeing potentially harmful content.
    13. Hide customer inactive action: Remove the option to let service reps mark an active messaging session as inactive.
    14. Hide Translation Preview: Remove the translation preview bar from the enhanced conversation component in the Service rep console.
    15. Show chat exit confirmation: Present a confirmation modal to Service reps when they end or leave a chat.
    16. Minutes to Respond: Prompt service reps to respond if too much time has passed since the customer’s last message. For example, enter 4 to prompt reps after 4 minutes passed since the customer’s last message. To prompt a user to respond in a combination of minutes and seconds, use this field in conjunction with the Seconds to Respond field.
    17. Seconds to Respond: Prompt service reps to respond if too much time has passed since the customer’s last message. To respond in under a minute, enter a number between 1 and 59, and leave the Minutes to Respond field blank. To prompt a user to respond in a combination of minutes and seconds, use this field in conjunction with the Minutes to Respond field. To prompt a user to respond after a number of whole minutes have passed, leave this field blank and only use the Minutes to Respond field.
    18. Adjust Height (in Pixels): Enter a value from 500 to 1000 to adjust the Enhanced Conversation component height in the Service Console. Note that you can't manually set the width, but you'll get an error message if the width is below 320 pixels due to the layout getting crowded.
3. Save your changes.

## Showing Messaging Components in the Service Console

To send most messaging components, service reps click the messaging component action in the messaging window and select a component. However, reps must run a flow to send messaging components with dynamic content, such as time selectors or components that rely on parameters.

Here’s how to show dynamic messaging components in the Service Console.

1. Drag a Flow component onto your Messaging Session page layout.
2. In the properties pane, select a flow that references a messaging component.
3. In the recordID field, enter the variable that is included in the selected flow’s Enhanced Message component. Then, select **Pass record ID into this variable**. If these properties aren’t completed, service reps can’t send the messaging component to customers.
    
    ![Flow component properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/flow_gotcha.png)
4. Save your changes and activate the page.

If you plan to create multiple messaging components that are linked to flows, here are two ways to help service reps quickly find the flow they need in the Service Console:

- Group the Flow components in an Accordion component. To help service reps understand the purpose of the accordion component, enter a custom section label—for example, the screenshot shows an accordion component labeled Messaging Components (Dynamic).
- Group all messaging component flows as subflows within one larger flow. When a service rep runs the flow, they select the relevant sub-flow to insert the messaging component they need.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Auto-response messaging components, which are available only for Enhanced Chat, aren’t sent from the Service Console. Instead, they’re selected in the channel’s settings. The components are sent to the customer automatically when a messaging session starts or ends, or when a service rep joins.

#### See Also

- [Set Up a Flow to Send Time Selectors in Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.messaging_components_flow_time_selector.htm&release=264.0.0&type=5 "Let service reps send time selector components in supported enhanced Messaging channels and Enhanced Chat. Create a screen flow, associate it with a messaging component and an Apex class, and add it to the Service Console.")
- [Set Up a Flow to Send Questions with Options in Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.messaging_flow_dynamic_questions.htm&release=264.0.0&type=5 "To let service reps send a question with dynamic options in supported enhanced Messaging channels or Enhanced Chat, create a flow and associate it with your question component. Then, add the flow to the Service Console.")
- [Send Messaging Components in Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.messaging_send_components.htm&release=264.0.0&type=5 "Messaging components let you send structured content, such as a question with clickable options, to customers in enhanced Messaging channels and Enhanced Chat. Admins create messaging components ahead of time so that service reps can quickly select and send them during messaging sessions.")