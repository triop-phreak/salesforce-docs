---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f53014ab38252f60306427d4b9de562d255f7749217048a7af8a3e9cb7d42c8
title: Ensure Compliance in SMS Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_sms_ensure_compliance_in_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_sms_ensure_compliance_in_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e3b203d1d66c8ab3f8f3e3a55cc68e3b31650224597875274bd85358b8ed42d
description: To stay compliant, adhere to regulations like Telephone Consumer Protection Act (TCPA) in the United States and General Data Protection Regulation (GDPR) in Europe, and other regional laws. Here are a few best practices to deliver a positive customer experience.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Ensure Compliance in SMS Campaigns

To stay compliant, adhere to regulations like Telephone Consumer Protection Act (TCPA) in the United States and General Data Protection Regulation (GDPR) in Europe, and other regional laws. Here are a few best practices to deliver a positive customer experience.

- **Consent**
    
    Explicit consent is required for SMS marketing. Renew consent annually or after 6–12 months of inactivity. Consider implementing reconfirmation campaigns with enticing offers like exclusive discounts to encourage users to reconfirm their subscription.
- **SMS Opt-in and Opt-out**
    
    Use a double opt-in process where you send a confirmation SMS to users, asking them to reply "YES" to confirm their subscription. Always include 'Text STOP to unsubscribe' in every message, and process opt-outs immediately. Salesforce marketing tools maintain logs of opt-ins, opt-outs, and message content in the event of audits or legal disputes.
- **User Preferences and Privacy**
    
    Allow customers to select their preferred communication channels (email, SMS, WhatsApp, push notifications) during the opt-in process. Respect user choices and stop sending messages to opted-out channels. Don’t hide opt-in language or precheck boxes. Always include a link to your privacy policy during sign-up to inform customers about future data usage, storage, and protection. When available, use message frequency preferences to avoid opt-outs, as overmessaging can lead to fatigue or brand distrust.
- **Message Content**
    
    Avoid sending adult content, or content related to controlled substances, gambling, hate speech, or violence, or fraudulent messages. When you use URLs in your messages, register them with carriers in your country to avoid message blocking.
- **Data Security and Sender IDs**
    
    Implement data security measures that follow General Data Protection Regulation (GDPR), Telephone Consumer Protection Act (TCPA), and California Consumer Privacy Act (CCPA) regulations. Select the sender ID based on your country-specific regulations and messaging needs. Sender ID options include short codes, long codes, alphanumeric IDs, and toll-free numbers.

#### See Also

- [Message Content Considerations](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_message_content_considerations.htm&release=264.0.0&type=5 "Some content considerations to keep in mind are character sets and character limits in MobileConnect.")
- [Data View: SMSSubscriptionLog](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_sms_subscription_log.htm&language=en_US)