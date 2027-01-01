---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fdbcbaaee192def076b3d9e74a313b116cddba1171c1b9b7ff3eb66f8cd772b
title: Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_messaging_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_service.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d33996e40fd140a7e5479f13aa3d671f19d25d0cc0cdf0966a77e9eb4652c278
description: Explore the latest enhancements that empower reps and supervisors to more efficiently and effectively resolve customer issues over Messaging channels.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Messaging

Explore the latest enhancements that empower reps and supervisors to more efficiently and effectively resolve customer issues over Messaging channels.

- **[Clean Up Messaging Session List Views without Disrupting Conversation History (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_session_list_view.htm&release=260&type=5)**  
    To manage wait-time SLAs and perform end-of-day queue cleanup, you can now manually end Enhanced messaging sessions from a list view. Previously, you had to end the entire conversation from the Messaging Session list view on a Messaging User’s profile, preventing future messaging sessions for that same messaging user from being stitched together in a conversation history.
- **[Create Dynamic WhatsApp Messaging Content](https://help.salesforce.com/s/articleView?id=release-notes.rn_dynamic_whatsapp_flows.htm&release=260&type=5)**  
    Go beyond simple data collection. Transform your WhatsApp Flows into dynamic, data-driven experiences to drive higher customer engagement and conversion rates. Based on input data and user responses, adapt the message content and screens. For example, offer personalized interest rates based on the user’s credit history or dynamically render the next screen in a WhatsApp Flow based on a user’s response in the previous screen.
- **[End Conversations from the Messaging Session List View](https://help.salesforce.com/s/articleView?id=release-notes.rn_reinstate_end_conversation.htm&release=260&type=5)**  
    You asked, we listened. We brought back the End Conversation menu option in the Messaging Session list view of a Messaging User record for Enhanced Messaging. When you select End Conversation, the messaging session is ended, and any future messaging sessions that are initiated by the end user aren’t stitched back to it in a cohesive conversation history.
- **[Prevent Reps from Disconnecting Conversation History](https://help.salesforce.com/s/articleView?id=release-notes.rn_end_conversation.htm&release=260&type=5)**  
    To preserve conversation history in Enhanced Messaging, we removed the End Conversation menu option from the list view for messaging sessions. Selecting this option prevented future messaging sessions for an end user from being stitched to existing messaging conversation history, which worked against the asynchronous promise of Enhanced Messaging. This menu option is still available in messaging sessions for Enhanced Chat.
- **[Manage Messaging Costs with Salesforce Message Credits](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_credits.htm&release=260&type=5)**  
    Optimize your messaging budget by switching to the new Salesforce Message Credits for WhatsApp and SMS. It tracks your WhatsApp and SMS consumption in real time through a single pool of credits that's applicable across Service and Marketing. You move away from bundled add-ons and pay for exactly what you use, with all messaging data integrated directly into your Salesforce Digital Wallet.
- **[Avoid Surprises with New License Checks in Messaging](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_checks.htm&release=260&type=5)**  
    During messaging channel setup, we now let you know if you’re missing or running low on brand licenses, campaign licenses, or SMS lease licenses, or SMS or WhatsApp message credits. We also show the number of licenses or requests remaining. These messages are visible on the Regulatory Compliance and Messaging Settings pages in Setup.
- **[Replace your Messaging Permission Set License](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_psl.htm&release=260&type=5)**  
    We’re replacing the Messaging User permission set license with a new one named Messaging Unlimited. To avoid interrupting feature access, if you upgrade your Messaging licensing model from Digital Engagement to Agentforce Contact Center Digital, assign the new permission set license to your Messaging users. If you’re still using Digital Engagement, no action is needed.
- **[Accept Clearer Terms and Conditions in Enhanced Chat](https://help.salesforce.com/s/articleView?id=release-notes.rn_ec_terms_and_conditions.htm&release=260&type=5)**  
    Read and accept a modernized Terms and Conditions page for Enhanced Chat channels. When you create your first Enhanced Chat channel, you’re prompted to accept terms and conditions only once per Salesforce org. Get the information you need quicker with shorter, simplified text and links.
- **[Let Service Reps Edit Chat and Messaging Responses with AI](https://help.salesforce.com/s/articleView?id=release-notes.rn_write_with_ai.htm&release=260&type=5)**  
    With Write with AI for Enhanced Chat and Messaging, service reps can instantly refine, expand, or shorten their messages to match your brand's tone, decreasing response time while improving the quality and consistency of customer interactions.
- **[Save Money by Hiding the Real-Time Translations Preview Bar](https://help.salesforce.com/s/articleView?id=release-notes.rn_hide_translation_preview.htm&release=260&type=5)**  
    Reduce calls to Agentforce Speech Foundation, each of which can consume flex credits if your free limit is reached, by hiding the Real-Time Translations preview bar. When the bar is hidden, a service rep won’t see a translation preview as they type, but their message will be translated when sent to the end user, calling Agentforce Speech Foundation just once.
- **[Protect Service Reps’ Privacy in Business-Initiated Outbound Messaging](https://help.salesforce.com/s/articleView?id=release-notes.rn_business_initiated_privacy.htm&release=260&type=5)**  
    Replace your Service reps’ first and last name with your Company Name in the disclaimer that’s sent to a Message End User the very first time that you send them a Business-Initiated Outbound message. Use this in conjunction with Aliases to ensure that reps’ private information is protected.
- **[Educate Service Reps About Chat Exit Behavior](https://help.salesforce.com/s/articleView?id=release-notes.rn_exit_chat.htm&release=260&type=5)**  
    Enable confirmation modals to provide Service reps with more information about what happens when they select Leave Chat or End Chat in various scenarios.
- **[Streamline the Management of WhatsApp Templates](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_whatsapp_template_in_salesforce.htm&release=260&type=5)**  
    Build and manage Utility and Marketing WhatsApp templates directly in Salesforce. You can now create, edit, submit for approval, publish, and delete these template types in Messaging Component Builder. By managing WhatsApp templates directly in Salesforce, you save time and minimize synchronization issues with your WhatsApp Business account (WABA). Previously, you created the WhatsApp templates and managed them in your WhatsApp Business account, and then import them into Salesforce.
- **[Take Ownership of your Data Residency on Unified WhatsApp](https://help.salesforce.com/s/articleView?id=release-notes.rn_uwa_data_residency.htm&release=260&type=5)**  
    Define the specific country or region where your WhatsApp data is stored at rest on Meta's side. By giving you control over data residency for each individual phone number, we help you meet your internal compliance and regulatory requirements.
- **[Review De-Duplication Activity for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=release-notes.rn_uwa_deduplication.htm&release=260&type=5)**  
    New logic ensures that you contact the most recently added individual in a Unified WhatsApp channel, and new error codes explain why other duplicate individuals weren’t contacted. Previously, there wasn’t logic to choose an Individual, and there weren’t error codes to explain why we made the choice.
- **[Legacy Chat Is Being Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_chat_retirement.htm&release=260&type=5)**  
    Legacy Chat is scheduled for retirement on February 14, 2026. You can continue to use Legacy Chat until that date, but we recommend transitioning to Enhanced Chat for modernized customer communication. Enhanced Chat offers many of the Legacy Chat features that you love, plus asynchronous conversations that can be picked back up at any time.
- **[Bring Your Own Channel](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc.htm&release=260&type=5)**  
    Improve the experience for reps and messaging end users by exploring the latest enhancements and updates for Bring Your Own Channel for Messaging and Bring Your Own Channel for Contact Center as a Service (CCaaS).
- **[Support for Migration of SMS Channel Metadata from Sandbox to Production and Vice Versa](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_metadata_migration.htm&release=260&type=5)**  
    You can now migrate SMS channels metadata from a sandbox org to a production org using metadata APIs and the tools that you're comfortable with.
- **[Manage Activation and Deactivation of Enhanced Messaging Channels in Bulk](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_sms_bulk_activation.htm&release=260&type=5)**  
    You can now activate and deactivate enhanced SMS messaging channels in both sandbox and production environments, either in bulk using a CSV file or individually at the record level.
- **[Convert Approved SMS Codes to SMS Channels in Service Cloud](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_sms_code_conversion.htm&release=260&type=5)**  
    You can now convert your approved SMS codes to SMS channels in bulk or individually from Setup.
- **[Manage Brands, Campaigns, and SMS Code Requests from Production Only](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_sms_regulatory_compliance.htm&release=260&type=5)**  
    Your changes to brands, campaigns, and SMS code requests are now restricted to production environments.
- **[Process Payments Seamlessly in WhatsApp Conversations](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_whatsapp_payments.htm&release=260&type=5)**  
    Process your payments instantly and seamlessly in WhatsApp while having a conversation with your customer. The Payment Messaging component now supports WhatsApp. Sales reps can now send secured direct payment requests to customers.