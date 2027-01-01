---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b2ff650e1f7ee6bac9eae9c9f4f8ef1c65a73f3d470936514334e4abf8bfe8d
title: Opt into Additional AI Features with Amazon Connect Customer (Now Off by Default)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_connect_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_connect_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 901aa1016b66d6841ba5f941e502996c28f573a1109a7f72e1bfc488a44a00cc
description: Amazon has introduced Amazon Connect Customer, an optional feature set that brings additional AI capabilities to your contact center. Previously, the AI capabilities were turned on by default, but now they are an opt-in service. You can choose to turn on Connect Customer at an additional cost if it fits your business needs.
products:
  - Cross Cloud
release: "264"
---
# Opt into Additional AI Features with Amazon Connect Customer (Now Off by Default)

Amazon has introduced Amazon Connect Customer, an optional feature set that brings additional AI capabilities to your contact center. Previously, the AI capabilities were turned on by default, but now they are an opt-in service. You can choose to turn on Connect Customer at an additional cost if it fits your business needs.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?language=en_US&id=service.voice_telephony_models.htm&type=5).

- Salesforce Voice with Amazon Connect

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**Why:** To prevent unexpected Salesforce platform minutes, we're proactively turning off Amazon Connect Customer across all accounts. After this change, your instance returns to the Connect Customer Basic model at the standard rate, and no action is required from you.

If you choose to enable Connect Customer, your usage is billed at 2.1× the standard base rate for your platform minutes, thus increasing your Salesforce platform minutes consumption.

**How:** To turn on Amazon Connect Customer, log in to the AWS console, go to your Connect instance, and turn on the feature in the Customer settings. You can also use the AWS CLI to turn it on or off at any time.

#### See Also

- [_Salesforce Help_: Salesforce Voice with Amazon Connect Customer (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_connect_customer_overview.htm&language=en_US)