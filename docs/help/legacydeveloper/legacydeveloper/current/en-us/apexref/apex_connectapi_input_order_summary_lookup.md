---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6e20efec531bf37857c67caf035935ac3d0be4c4f32e756de8568edd73804a7f
title: ConnectApi.OrderSummaryLookupInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_order_summary_lookup.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_order_summary_lookup.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f369ff4ab5455be9e9c6d0313925637d8b7aa85cc5b814e4f5f770d8540bfbf
description: Order summary lookup input.
---
# ConnectApi.OrderSummaryLookupInput

Order summary lookup input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| orderSummaryIdOrRefNumber | String | Either the order summary ID or reference number value. | Required | 58.0 |
| verification | [ConnectApi.OrderSummaryVerificationInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_order_summary_verification.htm "Order summary verification input.") | Verification attributes for guest shoppers. | Optional | 58.0 |