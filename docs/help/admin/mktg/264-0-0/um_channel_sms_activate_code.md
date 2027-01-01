---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc3f3a756586edbedbbbf70460ac58c8540d183ae1efe4a06af1f12ecbdd4164
title: Activate Your SMS Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_activate_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_activate_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da187303ed9a5829a2826125e9163e67d6b9760cc14a8cc87c7329c676606daf
description: After your SMS code request is approved, your code appears in the SMS Codes section of Setup with an Inactive status. You must activate your SMS code to use it.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Activate Your SMS Code

After your SMS code request is approved, your code appears in the SMS Codes section of Setup with an Inactive status. You must activate your SMS code to use it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter SMS Codes, and then select **SMS Codes**.
2. Click the code that you want to activate.
3. On the Consent tab, set your consent opt-in status to **Explicit** or **Double Opt-in**.
4. Enter your opt-in and keyword information.
5. Save your changes.
6. Activate the capabilities that you want to add to the code. These capabilities can require additional steps depending on how you configure your Salesforce org.
    
    To send and receive SMS messages using Flow, in the Activate Send and Receive Messages via Flow section, click **Activate**.
7. To support agent and bot conversation via Service Cloud, in the Activate Access to Agent and Bot Conversational Support section, click **Configure** and complete these steps.
    1. On the Messaging Settings page, in the Omni-Channel Routing section, click Edit and set the Omni-Channel Routing configuration to route service messages to queues, flows, or agents depending on your business needs.
    2. Save your configuration.
    3. Go to your SMS code details page and in the Activate Access to Agent and Bot Conversational Support section, click **Activate**.