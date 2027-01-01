---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 065f51d9ba79edbbcb7ea9207b839a8e0b9a692ca295c57278c2c71237b82722
title: ConnectApi.CalculateCartResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_summary_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_summary_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6ad4370b5696e8979b59834575c30460dfb0b8de3b714a5d63cab1bff4613c5
description: Result of a cart calculate request. Includes a cart summary with calculated cart values.
---
# ConnectApi.CalculateCartResult

Result of a cart calculate request. Includes a cart summary with calculated cart values.

Subclass of [ConnectApi.CommerceResultRepresentationBase](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_result.htm "Base cart calculate output class.")

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| data | [ConnectApi.CartSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_summary.htm "A cart summary.") | A cart summary with calculated cart values. | 62.0 |