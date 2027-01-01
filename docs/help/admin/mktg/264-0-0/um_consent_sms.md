---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78174de6b98fb5a523119bab8a15d0a90979e18edc5a8c2b8708f3bd77e51da3
title: Manage SMS Consent in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_consent_sms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_consent_sms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e80128d5789d36d61e84683026538200ed2d6cad63b6e5584cb5aae66091c20
description: We manage consent to the SMS channel in Unified Messaging via communication subscriptions. Each SMS code is mapped to one or more communication subscriptions. When a recipient opts in to an SMS channel, they opt in to the communication subscriptions mapped to the SMS channel and code. If a recipient opts out of an SMS channel, they opt out of all communication subscriptions mapped to that SMS channel and code. Manage SMS consent and keywords for each connected number.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage SMS Consent in Unified Messaging

We manage consent to the SMS channel in Unified Messaging via communication subscriptions. Each SMS code is mapped to one or more communication subscriptions. When a recipient opts in to an SMS channel, they opt in to the communication subscriptions mapped to the SMS channel and code. If a recipient opts out of an SMS channel, they opt out of all communication subscriptions mapped to that SMS channel and code. Manage SMS consent and keywords for each connected number.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter SMS Codes, and then select **SMS Codes**.
2. Click **Request Code**.
3. In the Consent tab, set your consent opt-in status to **Explicit** or **Double Opt-in**.
    
    If you selected Double Opt-in, optionally modify the **Double Opt-in Prompt**. Subscribers receive this message to confirm their opt-in before they can receive messages from the selected number.
4. For Consent Keyword Settings, enter the keywords and messages that enable opt-in, opt-out, and help conversations with your subscribers.
    
    All languages default to the keywords that you enter here.
5. To include language-specific keywords and messages, click **Add Language-Specific Consent Keywords** and enter the text for the additional languages.
6. Click **Save**.

#### See Also

- [_Salesforce Help:_ Understanding Consent Concepts in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&language=en_US)
- [Sample SMS Message and Related Information for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.")