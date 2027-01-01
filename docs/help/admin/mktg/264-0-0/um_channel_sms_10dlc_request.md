---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a753b761933121b4afcd2d66a6dea801adc3b32b4f1d041b2c6895cfe555a1a9
title: Request a 10-Digit Long Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_10dlc_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_10dlc_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac89d50bfe16bf21169f92e32f4a66e07f39ed7098bdc2dfae21cc0bbc61273
description: You can request a 10-digit long code for sending SMS messages in the United States. Processing your code request can take up to 2 business days, depending on how long it takes for carriers and aggregators to provide approval.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a 10-Digit Long Code

You can request a 10-digit long code for sending SMS messages in the United States. Processing your code request can take up to 2 business days, depending on how long it takes for carriers and aggregators to provide approval.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)

Important SMS Messaging in the United States and Canada is highly regulated by US and CA carriers and applicable laws. Salesforce supports the use of sanctioned, carrier-approved sender codes only for US and CA SMS messaging. Review these guidelines and restrictions for using sender codes for SMS sending in the United States and Canada. The information provided doesn’t, and isn’t intended to, constitute legal advice. All information is only for general informational purposes. Consult your own legal counsel for guidance on use cases and applicable legal and industry requirements. The overall registration process can take several weeks, so make sure to plan ahead.

1. Before you start, verify that you have a [registered brand](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_brand_request.htm&release=264.0.0&type=5 "You can request one brand per purchased 10-digit long code. Processing your brand request can take up to 5 business days, depending on the third-party SMS vetting partner to provide approval.") and submitted your [campaign request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_campaign_request.htm&release=264.0.0&type=5 "Before you can request a campaign, obtain a brand. You can request one campaign per purchased 10-digit long code. Although you can use up to 49 codes for a single campaign, we recommend you to use only one code per campaign. Processing your campaign request can take up to 10 business days, depending on the time needed for carriers and aggregators to provide approval.").
2. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
3. Click **Request Code**.
4. Select **United States** as the country.
5. Select **10-digit Long Code** for the code type, and then click **Next**.
    
    10DLC numbers are restricted to domestic messaging. You can only exchange messages with numbers within the same country.
6. Enter the total number of unique phone numbers that you want to purchase.
7. Select a registered brand and campaign.
8. For **Selection Preference**, select **Any** to automatically provision the fastest available numbers, or filter by a specific **Location**, **Number** prefix, or **Zip Code**.
9. Review the regulatory compliance notices, and then click **Next**.
10. If you're requesting 10 or more code, provide a business justification.
    
    For example, "We’re requesting multiple codes to validate message routing across different regions."
11. Submit the request.

You can save up to 10 drafts of your requests for brands, campaigns, and codes. Track your progress on the Open Requests tab of the SMS Codes page, where these statuses appear.

- Inactive: A code is available but you must provide more information before it can be activated. These codes can't be used to send SMS messages.
- Active: The code is available and ready to use for sending SMS messages.
- Blocked: The code is blocked due to an expired contract or compliance violations. These codes can't be used to send SMS messages.
- Disabled: The code is no longer available. You can’t renew this code or use it to send SMS messages.

#### See Also

- [Sample SMS Message and Related Information for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.")