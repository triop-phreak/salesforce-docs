---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 648029b858134d3fe787db7b4771fd25009481cb31a214283a519f2041b3136a
title: Billing for IVR Utterances and Salesforce Voice Minutes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_billing_ivr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_billing_ivr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd8b88ef962a400a31c1e90294c2594cca307da3a91ea7a1ce5a79f7433e5e6
description: When using Salesforce Voice with Amazon Connect, you’re billed for IVR utterances and Salesforce Voice minutes only if you exceed your purchased allowance. Each Service Cloud Voice with Amazon Connect license grants a user a certain number of IVR utterances and Service Cloud Voice minutes each month. Each month, you can also purchase additional utterances or minutes, if needed.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Billing for IVR Utterances and Salesforce Voice Minutes

When using Salesforce Voice with Amazon Connect, you’re billed for IVR utterances and Salesforce Voice minutes only if you exceed your purchased allowance. Each Service Cloud Voice with Amazon Connect license grants a user a certain number of IVR utterances and Service Cloud Voice minutes each month. Each month, you can also purchase additional utterances or minutes, if needed.

This article applies to:

- Salesforce Voice with Amazon Connect

Consider an example scenario.

- Licenses purchased: 10
- IVR utterances per user per month: 750
- Voice minutes per user per month: 750

In one year, the 10 users can consume up to 90,000 (10X×750 ×12) IVR transactions, and 90,000 Salesforce Voice minutes. These Voice minutes are pooled across your 10 users, whereas the utterances are not.

Each month, you receive an email specifying the number of IVR utterances and Service Cloud Voice minutes used. Our service tracks Salesforce Voice minutes usage per-second, with a minimum of 10 seconds per call. If you exceed your monthly maximum, you aren’t billed. However, if your consumption across all org exceeds the annual maximum number, for example 90,000 Salesforce Voice minutes in the example scenario described, you receive a bill for the overage during that month and every month thereafter for the remainder of that year. The maximum IVR utterances and Salesforce Voice minutes reset each year.