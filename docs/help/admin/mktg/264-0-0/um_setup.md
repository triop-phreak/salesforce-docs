---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ef1c3f986d384e09423af84bbbb0c3e7c63e28df4ecbee06e0a543ab0c05d9
title: Unified Messaging Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148226e516a71058c48c4aca5b2a9b322998e6f32eb4debadde2c371a63b8e76
description: Configure each channel in the Unified Messaging section of Salesforce Setup. All channels include required setup steps as well as optional configuration steps specific to that channel. For example, you can enable WhatsApp for Digital Engagement and Marketing Cloud Engagement. To fully enable a WhatsApp channel for these apps, you must both create the connection and deploy data kits and streams for each channel in Data 360. These streams establish the relationships required to target subscriber segments and capture data on how subscribers engage with your messages.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified Messaging Setup

Configure each channel in the Unified Messaging section of Salesforce Setup. All channels include required setup steps as well as optional configuration steps specific to that channel. For example, you can enable WhatsApp for Digital Engagement and Marketing Cloud Engagement. To fully enable a WhatsApp channel for these apps, you must both create the connection and deploy data kits and streams for each channel in Data 360. These streams establish the relationships required to target subscriber segments and capture data on how subscribers engage with your messages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for Email, SMS, and RCS is available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr></tbody></table>

- **[Connect to Data 360 for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_enable_channel.htm&release=264.0.0&type=5)**  
    Before you can send messages, connect to Data 360 and deploy the required data kits. A data kit is similar to a managed package, and it contains everything that you need to get started. Use a data kit to create data streams, which establish the relationships that are required to track engagement and honor consent. Create a Data 360 connection for each channel that you plan to use.
- **[Create a Branded Domain for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_set_up_branded_domain.htm&release=264.0.0&type=5)**  
    Use a branded domain to shorten URLs to personalized links. You can then use shortened text in your messages and use the links to track interactions. A branded domain requires a valid CA-signed HTTPS certificate.
- **[Standardize Phone Numbers to the E.164 Format](https://help.salesforce.com/s/articleView?id=mktg.um_channel_e164_formatting_enable.htm&release=264.0.0&type=5)**  
    E.164 is an internationally recognized standard that ensures every device has a globally unique number consisting of a plus sign (+), country code, and phone number. For example, +14155552671. For best results, turn on automatic E.164 formatting for your phone numbers.
- **[Create a Unified WhatsApp Messaging Channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp.htm&release=264.0.0&type=5)**  
    Create a WhatsApp channel that supports both marketing and service interactions. Give reps access to a full customer profile that includes both marketing and support interaction history.
- **[Set Up an Email Unified Messaging Channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email.htm&release=264.0.0&type=5)**  
    Configure these settings to send email messages with Unified Messaging.
- **[Set Up an SMS Unified Messaging Channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms.htm&release=264.0.0&type=5)**  
    Create an SMS channel that supports both marketing and service interactions. To set up an SMS channel requires requesting the code to send your SMS messages, including any brands or campaigns used as part of your sends.
- **[Set Up Unified RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_overview.htm&release=264.0.0&type=5)**  
    Create an RCS channel to send rich media content to your customers. To set up an RCS channel, you must first request an RCS agent to verify your business identity, and then launch the agent in the required country.