---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8675d293b52ea422beb0160d0116fb24ba8380a82212f2ece2b81d059235e3e9
title: Set Up an SMS Unified Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff691cdd03ba074d82f6ef376c1f019cb2a0a4cc84e30371f2d4671c3d5e7692
description: Create an SMS channel that supports both marketing and service interactions. To set up an SMS channel requires requesting the code to send your SMS messages, including any brands or campaigns used as part of your sends.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up an SMS Unified Messaging Channel

Create an SMS channel that supports both marketing and service interactions. To set up an SMS channel requires requesting the code to send your SMS messages, including any brands or campaigns used as part of your sends.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

- **[SMS Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.um_overview_limits_sms.htm&release=264.0.0&type=5)**  
    Get to know the limits that apply to sending SMS messages in MobileStudio.
- **[Manage SMS Consent in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_consent_sms.htm&release=264.0.0&type=5)**  
    We manage consent to the SMS channel in Unified Messaging via communication subscriptions. Each SMS code is mapped to one or more communication subscriptions. When a recipient opts in to an SMS channel, they opt in to the communication subscriptions mapped to the SMS channel and code. If a recipient opts out of an SMS channel, they opt out of all communication subscriptions mapped to that SMS channel and code. Manage SMS consent and keywords for each connected number.
- **[Set Up SMS Requirements by Country](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_set_up_sms_country.htm&release=264.0.0&type=5)**  
    To activate SMS sending, follow the self-service procurement process based on your country.
- **[Request an International One-way Sending Code](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_request_one_way_code.htm&release=264.0.0&type=5)**  
    Use an international one-way sending code to directly contact SMS recipients in several different countries at the same time. Follow these instructions to request a code for use in this sending activity. You can use the same code to send to many different countries, but each country has its own rules and limits. Make sure that each send follows these rules.
- **[Request a Location-Specific Sending Code](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_request_location_specific_code.htm&release=264.0.0&type=5)**  
    Salesforce supports SMS messaging in many countries. After you review the rules and limits for each country that you're sending from and sending to, you can request a sender code.
- **[Messaging Considerations and Compliance](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_request.htm&release=264.0.0&type=5)**  
    To improve your chances of receiving approval for your brand, campaign, and code requests, follow these guidelines. Requests that don't meet these guidelines are likely to be rejected and could delay your marketing efforts.
- **[Activate Your SMS Code](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_activate_code.htm&release=264.0.0&type=5)**  
    After your SMS code request is approved, your code appears in the SMS Codes section of Setup with an Inactive status. You must activate your SMS code to use it.
- **[Sample SMS Message and Related Information for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5)**  
    Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.
- **[SMS Engagement Data in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_engagement.htm&release=264.0.0&type=5)**  
    Unified Messaging captures SMS engagement data in a data model object (DMO) in Data 360. Every send or interaction with your SMS messaging activities generates this data. You can use these fields to segment audiences or populate reports on your messaging activities.
- **[Pause Traffic in a Unified SMS Channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_pause.htm&release=264.0.0&type=5)**  
    To troubleshoot your channel configurations, pause your messaging traffic. You can pause all traffic to the channel, or just pause sent or received messages via Flow and access to bots and human agents.
- **[Activate and Deactivate SMS Channels](https://help.salesforce.com/s/articleView?id=mktg.um_channel_test_sms_in_sandbox.htm&release=264.0.0&type=5)**  
    You can activate or deactivate Short Message Service (SMS) channels in your sandbox and production orgs. However, the same SMS channel can't be activated in both orgs at the same time. SMS usage in the sandbox or production org will deduct from your SMS credits. Before activating the SMS code in a sandbox org, make sure that the code isn't being used in a production org.
- **[Set Up an SMS Conversation in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_conversation.htm&release=264.0.0&type=5)**  
    When you set up Conversational SMS, recipients can reply to your marketing and service messages. Then, you can route those replies to people or bots that can address them. To set up a conversation, enable settings and create a flow.
- **[Configure a Blockout Window for SMS and WhatsApp in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_sms_blockout_window.htm&release=264.0.0&type=5)**  
    To increase the chances that your messages are well-received by your customers, set a blockout window for when not to send SMS and WhatsApp messages.