---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765d3e6d88b6e851e30894dca46795f70b0f3020128327b992792623461fc3fb
title: Create Messages in MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_creating_a_new_message_in_mobileconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_creating_a_new_message_in_mobileconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6f5dfd88844a50f30f99cba8838848ff95cb8207798e18251d8ecb1a8621782
description: Use one of the templates in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create Messages in MobileConnect

Use one of the templates in Marketing Cloud Engagement.

After the message is created, it takes several minutes to activate, send, or schedule the message.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)

Tip To test a message, click **Perform Test** to activate the keyword and confirmation message for 60 minutes. When you text that keyword to the code, you receive the confirmation message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note If you don't see templates in MobileConnect that you want to use, contact your Salesforce account representative.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d16985e50">If you want
            to:</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16985e53">Use this template</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16985e50 ">Send a message</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Send an SMS to your subscribers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Outbound Message</td>

        </tr>
        <tr class="">
          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Send an MMS to your subscribers—US and
            Canada only</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Outbound Media</td>

        </tr>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d16985e50 ">Get subscribers or
            recipients</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Invite people to subscribe to your
            messages</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Mobile Opt-in</td>

        </tr>
        <tr class="">
          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Invite people to subscribe to your
            emails</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Email Opt-in</td>

        </tr>
        <tr class="">
          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Invite people to receive a triggered
            email</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Send Email</td>

        </tr>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Send a survey</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Invite recipients to vote or respond to a
            survey</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Vote/Survey</td>

        </tr>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16985e50 ">Send automatic messages</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Create an automatic SMS response to incoming
            messages</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Text Response</td>

        </tr>
        <tr class="">
          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Create an automatic MMS response to incoming
            messages</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Media Response</td>

        </tr>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Unsubscribe</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Unsubscribe people from receiving messages
            based on a single keyword—Australia
            only</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">SMS Keyword Opt-out</td>

        </tr>
        <tr class="">
          <td data-label="If you want to:" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Capture information</td>

          <td data-label="Use this template" class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e50 ">Prompt recipients to provide information to
            store as contact attributes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16985e53 ">Info Capture</td>

        </tr>
      </tbody>
    </table>

- **[Message Content Considerations](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_message_content_considerations.htm&release=264.0.0&type=5)**  
    Some content considerations to keep in mind are character sets and character limits in MobileConnect.
- **[Considerations for Using Engagement Shortener in India](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_engagement_shortener_considerations_india.htm&release=264.0.0&type=5)**  
    Before using the Marketing Cloud Engagement shortener, keep these considerations in mind.
- **[MobileConnect and Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_mobileconnect_with_journey_builder.htm&release=264.0.0&type=5)**  
    Before using MobileConnect with Journey Builder in Marketing Cloud Engagement, complete these prerequisites and review the information regarding personalization.
- **[Use MobileConnect with Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_mobileconnect_with_automation_studio.htm&release=264.0.0&type=5)**  
    You can create three different automations in Automation Studio for MobileConnect: Import Mobile Contacts, Refresh Mobile Filtered List, and Send SMS Contacts.
- **[Create a MobileConnect SMS or MMS Message](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_messages.htm&release=264.0.0&type=5)**  
    Create and send engaging messages using templates in Marketing Cloud Engagement. MMS is only available in the United States.
- **[Data Extension Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_data_extension_sends.htm&release=264.0.0&type=5)**  
    Improve audience segmentation and filtering for your MobileConnect messages. Use attributes and information stored in Marketing Cloud Engagement data extensions.
- **[Create an Outbound Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_outbound_message.htm&release=264.0.0&type=5)**  
    Use the Outbound Message template to create and send an SMS message to your subscribers in Marketing Cloud Engagement.
- **[Create a Text Response Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_text_response.htm&release=264.0.0&type=5)**  
    Use the Text Response template to send an automatic response to incoming SMS messages with a specific keyword in Marketing Cloud Engagement.
- **[Create a Vote or Survey Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_votesurvey.htm&release=264.0.0&type=5)**  
    Invite people to vote or respond to a one-question survey via SMS in Marketing Cloud Engagement.
- **[Create a Mobile Opt-In Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_mobile_opt-in.htm&release=264.0.0&type=5)**  
    Use the Mobile Opt-in template to invite people to subscribe to your SMS or MMS messages. For example, in-store signs can prompt people to opt in. The Mobile Opt-in template defines the code and keyword combination, the message they receive, and other information.
- **[Create an Info Capture Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_info_capture.htm&release=264.0.0&type=5)**  
    Prompt recipients to provide information in Marketing Cloud Engagement. This information is stored as attributes on the contact record.
- **[Create an Outbound Media Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_outbound_media.htm&release=264.0.0&type=5)**  
    Create and send an MMS message to your subscribers in Marketing Cloud Engagement. The Outbound Media template is available only in the United States and Canada.
- **[Create a Media Response Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_media_response.htm&release=264.0.0&type=5)**  
    Create an MMS response that is sent automatically to incoming messages in Marketing Cloud Engagement.
- **[Create an Email Opt-In Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_email_opt-in.htm&release=264.0.0&type=5)**  
    Use the Email Opt-in template in Marketing Cloud Engagement to invite people to subscribe to your email messages. In-store signs can prompt people to opt in. The Email Opt-in template defines the code and keyword combination, the message that responders receive back, and so on.
- **[Create a Send Email Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_send_email.htm&release=264.0.0&type=5)**  
    Use the Send Email template in MobileConnect to invite people to subscribe to your email messages.
- **[Create an SMS Keyword Opt-Out Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_sms_keyword_opt_out.htm&release=264.0.0&type=5)**  
    Use the SMS Keyword Opt-out template to unsubscribe Australian contacts and subscribers from receiving SMS messages in MobileConnect.
- **[Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_cases.htm&release=264.0.0&type=5)**  
    Use cases are things you can do in MobileConnect to expand its functionality and the reach of your messages.
- **[Message Statuses](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_message_statuses.htm&release=264.0.0&type=5)**  
    MobileConnect message send statuses include:

#### See Also

- [Get Started in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_getting_started_with_mobileconnect.htm&release=264.0.0&type=5 "A list of essential tasks to help you get started using MobileConnect.")