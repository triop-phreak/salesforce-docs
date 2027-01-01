---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74e7aba2a6dd6e8994415722518572142b1adf50a5d3e2248f153035b6c4fa70
title: Billing Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b559c76a2ffc13849bd9c597fe5a0deb1fbf33e9188b040e7d29428ac3408e37
description: When you’re using Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), it's important to understand how billing works for IVR utterances, Salesforce Voice minutes, and telephony minutes.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Billing Details

When you’re using Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), it's important to understand how billing works for IVR utterances, Salesforce Voice minutes, and telephony minutes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

- **[Billing for IVR Utterances and Salesforce Voice Minutes](https://help.salesforce.com/s/articleView?id=service.voice_billing_ivr.htm&release=264.0.0&type=5)**  
    When using Salesforce Voice with Amazon Connect, you’re billed for IVR utterances and Salesforce Voice minutes only if you exceed your purchased allowance. Each Service Cloud Voice with Amazon Connect license grants a user a certain number of IVR utterances and Service Cloud Voice minutes each month. Each month, you can also purchase additional utterances or minutes, if needed.
- **[Billing for Telephony Minutes](https://help.salesforce.com/s/articleView?id=service.voice_billing_telephony_minutes.htm&release=264.0.0&type=5)**  
    Amazon Connect offers both Direct Inward Dial (DID) and toll-free phone numbers. DID and toll-free phone numbers are charged on a per-day basis.
- **[Billing Examples and Use Cases](https://help.salesforce.com/s/articleView?id=service.voice_billing_use_cases.htm&release=264.0.0&type=5)**  
    To better understand your org’s billing, it’s important to know the difference between Salesforce Voice minutes and telephony minutes, which are tracked and billed separately. Salesforce Voice minutes are prepaid entitlements that cover the core voice infrastructure, including transcription, data streaming, and so on. Telephony minutes are pay-as-you-go charges billed monthly by AWS for the actual connection to the telephony network. Most calls simultaneously consume both types of minutes. However, there are exceptions. For example, if a call is transferred and is no longer handled by Salesforce Voice, it stops consuming Salesforce Voice minutes but continues to consume telephony minutes.