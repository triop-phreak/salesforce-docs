---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b60ec6a10de02562a120c63dd8ab7fa9ca25629ae986754091e6e181144e8dc2
title: How Does Billing Work?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_amazon_how_billing_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_amazon_how_billing_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b52e331b6b98e711df11df2dec471ceb4b4ccab699f049168dc835078fa411a
description: Understand how you’re billed for IVR utterances, Salesforce Voice minutes, and telephony minutes.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# How Does Billing Work?

Understand how you’re billed for IVR utterances, Salesforce Voice minutes, and telephony minutes.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

## Understanding Billing for IVR Utterances and Salesforce Voice Minutes

When using Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), you’re billed for IVR utterances and Salesforce Voice minutes only if you exceed your purchased allowance. Each Salesforce Voice with Amazon Connect license grants a user a certain number of IVR utterances and Salesforce Voice minutes each month. Each month, you can also purchase additional utterances or minutes, if needed.

To understand how overage charges are incurred for IVR utterances and Salesforce Voice minutes, let’s look at a sample scenario. You purchase 10 licenses, each with 750 IVR utterances per user per month and 750 minutes per user per month. In one year, the 10 users can consume up to 90,000 (10\*750\*12) IVR transactions and 90,000 Salesforce Voice minutes.

Each month, you’ll receive an email that specifies how many IVR utterances and Salesforce Voice minutes were used. Our service tracks Salesforce Voice minutes usage per-second, with a minimum of 10 seconds per call. You will not be billed if you exceed your monthly maximum. We anticipate that some months can be busier than other months. However, if your organization exceeds the annual maximum number–like 90,000 Salesforce Voice minutes in this example–you’ll receive a bill for the overage during that month and every month thereafter for the remainder of that year. The maximum IVR utterances and Salesforce Voice minutes reset each year.

## Understanding Billing for Telephony Minutes

For telephony, Amazon Connect offers both direct inward dial (DID) and toll-free phone numbers. DID and toll-free phone numbers are charged on a per day basis, and there is a per-second charge (minimum 60 seconds) for any calls based on the type of phone number for inbound calls and the destination of outbound calls.