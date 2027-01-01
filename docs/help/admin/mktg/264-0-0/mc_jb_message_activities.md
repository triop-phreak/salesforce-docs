---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f93dde71708f425d943688006341139ff4706089b491b8a873bd3ec7f6cbf1b
title: Message Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_message_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_message_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9208c821978e65ce9251139271dfec79e008d1b0aceecd62179f5057725b31d
description: Messaging activities include email, SMS, LINE message, push notification, inbox message, in-app message, or any other form of content sent to contacts. To provide a mix of information about your brand or your product, vary the message content. Create message content before you build a journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Message Activities

Messaging activities include email, SMS, LINE message, push notification, inbox message, in-app message, or any other form of content sent to contacts. To provide a mix of information about your brand or your product, vary the message content. Create message content before you build a journey.

You can use any data stored in Marketing Cloud Engagement, including journey data, for personalization strings. Make sure that the attribute names used in personalization strings and dynamic content match the attribute names in the data extension exactly. Define a default value for every attribute so that the personalization string is never blank. If you insert a personalization string and the subscriber attribute isn't populated, the string is blank in the email. For example, set the First Name field default to **Customer** so that Dear Customer appears in the message if that field is blank in the data extension.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)

Tip Make sure to map attributes for personalization or dynamic content to the appropriate data source. If you use journey data and contact data, the values in the journey data are static, while contact data can change.

- **[Email Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_send_email_activity.htm&release=264.0.0&type=5)**  
    The Journey Builder email activity uses the power of Email Studio to send to Marketing Cloud Engagement contacts in a journey. Configure and review statistics without leaving Journey Builder.
- **[Use Transactional Reconciliation in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_transactional_reconciliation_jb.htm&release=264.0.0&type=5)**  
    Journey Builder can use Transactional Reconciliation to monitor the outcome of transactional emails sent within a journey. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.
- **[Mobile Activities in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_mobile_activities_in_journey_builder.htm&release=264.0.0&type=5)**  
    Journey Builder includes the SMS, LINE Message, Push Notification, In-App Message, and Inbox activities for sending to mobile devices from a journey. Add MobilePush inbox messages without leaving the journey. Configure SMS, LINE Message, In-App Message, and Push Notification Journey Builder activities to use messages created in Mobile Studio and Content Builder.