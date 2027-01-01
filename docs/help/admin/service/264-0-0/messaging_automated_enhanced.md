---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 060298f04c9ccbaeb551ffc72dc458aa4ed57a7772ac39b82715bcd0cb159ccb
title: Send Automated Messages in Enhanced Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_automated_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_automated_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7f9ef0cb45c42fd72fe748381ee43aedcd367970a7b714e85135a512ce755dc
description: Using a flow and a notification messaging component, send customers automated messages to notify them about a product delivery, case update, or something else.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Send Automated Messages in Enhanced Messaging Channels

Using a flow and a notification messaging component, send customers automated messages to notify them about a product delivery, case update, or something else.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_automated_enhanced__image_cgj_vgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_automated_enhanced__image_cgj_vgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Messaging for In-App, enhanced WhatsApp, enhanced SMS, enhanced LINE, and
              enhanced Apple Messages for Business channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Messaging for Web, standard and enhanced Facebook Messenger, standard WhatsApp,
              standard SMS, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155336e98">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">
              <p style="margin-bottom:0;">Manage Flow</p>
              <p style="margin-bottom:0;">AND View All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">To create messaging components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155336e98 ">
              <p>Customize Application AND View Setup and Configuration </p>
              <p>OR</p>
              <p style="margin-bottom:0;">System
                Administrator </p>
            </td>

          </tr>
        </tbody>
      </table>

Automated messages appear in a customer’s messaging history. They don’t require a response, but if the customer does respond, their response is routed back to your support team.

- **[Troubleshoot Errors for Automated Messages in Enhanced Messaging Channels](https://help.salesforce.com/s/articleView?id=service.messaging_enhanced_log.htm&release=264.0.0&type=5)**  
    If something goes wrong when a flow tries to send a message notification in an enhanced Messaging channel, review the Enhanced Messaging Log to find out what happened.

#### See Also

- [Considerations for Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_considerations.htm&release=264.0.0&type=5 "Before creating messaging components for service reps to send in messaging sessions, review important considerations.")

## Step 1: (Enhanced WhatsApp Only) Prepare Your Templates in WhatsApp Business Manager

In WhatsApp channels, automated messages must be based on a WhatsApp template. The template determines your component's look and feel in messaging sessions. When an automated message is sent in an enhanced WhatsApp channel, it counts as one outbound message, regardless of whether it’s sent within the 24-hour customer care window.

1. Verify that Salesforce supports the WhatsApp template that you want to create. Salesforce supports these native WhatsApp templates.
    
    - Auto-pay reminder
    - Delivery confirmation
    - Delivery update
    - Order confirmation
    - Order pickup
    - Order refund
    - Order status update
    - Payment notice
    - Receipt attached
    - Transaction alert
    - Interactive message templates that have interactive buttons to copy code, redirection buttons with static or dynamic URL, and interactive reply
    - Templates with location headers in utility and marketing categories
    - Authentication templates with copy code buttons and request phone number buttons
    
    WhatsApp external templates with location headers are supported in utility and marketing template categories. Real-time location sharing isn't supported. For setup steps, see [Create WhatsApp Location Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_location_templates.htm&release=264.0.0&type=5 "Share a clickable map of your business location—such as a store, ATM, or service center—with customers by adding a location header to a WhatsApp notification messaging component.").
2. If you’re upgrading from a standard channel or migrating a number from an external business service provider (BSP), copy your message templates from the original WhatsApp Business account (WABA) to the new WABA associated with your enhanced channel.
    1. From Setup, enter Messaging Settings in the Quick Find box and select **Messaging Settings**.
    2. In the channel list, click the name of your enhanced WhatsApp channel.
    3. Under Message Templates, enter the ID of your original WABA that was associated with your standard channel or external BSP. You must associate the original WABA and your new channel WABA with the same Meta Business ID.
3. Click **Copy Templates**.
    
    ![Message Templates section showing Copy Templates button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_template_copying.png)
4. Re-create any message templates that couldn’t be copied from a previous WABA.

To create a template with a location header, see [Create WhatsApp Location Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_location_templates.htm&release=264.0.0&type=5 "Share a clickable map of your business location—such as a store, ATM, or service center—with customers by adding a location header to a WhatsApp notification messaging component."). To create an authentication template, see [Create WhatsApp Authentication Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_authentication_templates.htm&release=264.0.0&type=5 "Send one-time verification codes to customers on WhatsApp to verify their identity during checkout, login, appointment confirmation, or other security-sensitive interactions.").

## Step 2: Create Notification Messaging Components

A notification messaging component determines the content of your automated message. Depending on the channel where it's sent, you can add special formats to further control your component’s appearance.

1. Create a notification messaging component in Setup.
    1. Go to the Messaging Components page in Setup.
    2. Click **New Component**.
    3. Click **Notification**, then click **Next**.
    4. Enter the plain text version of your automated message, using merge fields to add information like the customer’s name or case status. Upload an image, which is used in some component formats. Then, click **Next**.
    5. Enter a name and description for your component. For example, Order Status Change.
    6. Click **Done**. The Messaging Component Builder opens.
    7. Optionally, in the left-hand menu, click **Text** to further customize the plain text version of your automated message. The Text version is used in any channel where your preferred format isn’t available.
    8. Save your changes.
2. (Enhanced In-App Chat and Apple Messages for Business only) Optionally, include a rich link in your automated message.
    1. Click **Add Format**. Select **Rich Link**, and then click **Done**.
        
        ![Rich Link format selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_notif_r_link.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note Each messaging component is available in one or more formats, such as Rich Link, and some formats work only in certain channels. For a list of formats that each channel supports, see [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type."). It’s a good idea to add at least one supported format for each channel where the component will be sent. If no formats are added, the component uses the default text format.
    2. In the left-hand menu, click **Constant** to replace the example URL and link title with your own.
    3. In the left-hand menu, click **Rich Link** to confirm the format properties. For the image, URL, and link title, select **Constant** and select the only available constant.
    4. Save your changes.
3. (Enhanced WhatsApp channels only) Connect your messaging component to an existing WhatsApp message template.
    1. On the Details page of your component in the Messaging Component Builder, click **Add Format**. Select **External Template**, and then click **Done**.
        
        ![Rich Link format selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_notif_ext_template.png)
    2. Click **Select Template**.
    3. Select your WhatsApp Business account. Then, select your template from a list of your approved templates.
    4. In the properties pane, update your template’s properties—for example, select a standard object’s field value to show in your message.
    5. To edit your template in WhatsApp, click **Open in WhatsApp Business Manager** and make your edits. When you return to the Messaging Component Builder, refresh the page to see your changes.
    6. Save your changes. When you're ready, activate the component.

## Step 3: Create a Flow to Send Your Messaging Component

Create a flow that sends the notification messaging component under certain conditions.

Your flow only sends messages to customers who have a messaging user record associated with the messaging channel where you want to send it. For example, if your customer Leo doesn’t have a messaging user record that’s associated with your enhanced WhatsApp channel, the flow can’t send Leo an automated message in WhatsApp. Messaging user records are auto-created when customers contact you in the channel, but you can also create them [manually](https://help.salesforce.com/s/articleView?id=service.messaging_import_user_data.htm&release=264.0.0&type=5 "Salesforce automatically creates messaging user records for customers when they message your business. However, you can also mass-create messaging user records for WhatsApp and SMS channels.").

1. From Setup, in the Quick Find box, enter Flows, then select **Flows**.
2. Click **New Flow**.
3. Select the flow type, and click **Next**. The Flow Builder canvas opens.
4. Add a collection variable for the Messaging User object. This collection variable is populated with a list of messaging user record IDs based on your criteria. For example, you can configure your flow to send an automated message to a subset of messaging users based on channel and consent status.
5. Add an action to the canvas. The New Action window opens.
6. Select the Send Conversation Messages action and complete the fields.
    
    ![Send Conversation Messages flow action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_send_messages_action.png)
    
    1. In the Messaging Users field, select the collection variable that you created.
    2. In the Messaging Component field, select your new messaging component. Make sure that the component status is Active on the Messaging Components page in Setup.
    3. Select when to send the message.
    4. Select whether to apply the messaging end user's consent preferences for a channel when determining who receives the message (recommended).
    5. In the Session Longevity field, select one of these options to determine what to do after the message is sent.
        
        Select **Yes, End Session Immediately** if the end user doesn’t need to respond in this messaging session.
        
        Select **No, Keep Session Open** to give the end user a chance to respond in this messaging session. If a previous session is still open, this session closes immediately. You can’t have two messaging sessions open at the same time.
        
        Select **No, Keep Session Open or Append to Existing Session** to append the outbound triggered message to an existing, open messaging session with a New status. If there's no existing session with these characteristics, keep this session open. Examples of open sessions with a New status include rep-initiated or triggered outreach messages where the customer hasn’t replied yet.

You can use values from earlier in a flow to set inputs for the message. If the action fields don’t contain valid inputs, the flow fails.

To track messages sent by this flow action, review the Enhanced Messaging Log. 

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip If needed, service reps can also manually send notification messaging components to customers. Click the messaging component action in the messaging window, and select and send the component.

#### See Also

- [Flow Core Actions: Send Conversation Messages](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendconversationmessages.htm&type=5&language=en_US)