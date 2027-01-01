---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b3264d5a8c02c732d17e6cf7f45a75bbb9bad33f4a4d6bde7bd6e38e1170df1
title: Set Up SMS for the United Kingdom
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_setup_uk.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_setup_uk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ae505653fc5ccffa1784c98856ff8058d016b57e4712f6c013232d3553f080f
description: Set up one-way or two-way SMS sending for the United Kingdom. For one-way sending, use an Alphanumeric Sender ID. For low-volume, two-way sending, request a long code. For high-volume, two-way sending, request a short code.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up SMS for the United Kingdom

Set up one-way or two-way SMS sending for the United Kingdom. For one-way sending, use an Alphanumeric Sender ID. For low-volume, two-way sending, request a long code. For high-volume, two-way sending, request a short code.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before you start sending messages in the United Kingdom, review [Guide for Sending SMS Messages to the United Kingdom](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_uk.htm&release=264.0.0&type=5 "Review the guidelines and restrictions for sending SMS messages to recipients in the United Kingdom. This information is for general informational purposes only. This information doesn't, and isn't intended to, constitute legal advice. Consult your own independent legal counsel for guidance on use cases and applicable legal and industry requirements.")

## Supported Code Types

To select the best code type for your messaging strategy, review the operational differences.

Code Types    
|   | DYNAMIC ALPHA | LONG CODE | SHORT CODE |
| --- | --- | --- | --- |
| Format | Brand name | United Kingdom mobile number, typically beginning with +44 7 or 07 | 5-digit number |
| Best for | One-way alerts, one-time passwords, and branded marketing | Low-volume customer conversations and support | High-volume marketing and alerts |
| Setup Requirements | Not available through this self-service tool; no Salesforce aggregator integration for this channel in the UK | Contact and company details | Dedicated lease and provisioning |
| Provisioning Time | Instant (vetting required for top brands) | Instant (near-instant activation) | 4–8 weeks |
| Carrier Filtering Risk | Low (if sender name is whitelisted) | High (if used for bulk promotional) | Extremely low |
| Messaging | One-way | Two-way | Two-way |

- **[Request a Short Code for Two-Way Sending](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_shortcode_request_uk.htm&release=264.0.0&type=5)**  
    To send high-volume, two-way SMS messages in the United Kingdom, request a short code.
- **[Request a Long Code for Two-Way Sending](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_longcode_request_uk.htm&release=264.0.0&type=5)**  
    To communicate with your customers through a dedicated UK phone number, request a long code, also called a virtual mobile number (VMN).