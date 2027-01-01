---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7d04390bfea753e9729440cc0b0cd10e46b696c54e910097ff4f57b74e140f5e
title: ConnectApi.CommerceResultRepresentationBase
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ca39218420e34696ca1c373a2428e81ead6ff7118d114c488c6ecbebce1eeed
description: Base cart calculate output class.
---
# ConnectApi.CommerceResultRepresentationBase

Base cart calculate output class.

This class is abstract.

Superclass of:

- [ConnectApi.CalculateCartResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_summary_result.htm "Result of a cart calculate request. Includes a cart summary with calculated cart values.")

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| message | String | Message related to the request. | 62.0 |
| status | String | Asynchronous processing status of the cart, if asynchronous processing is enabled for the store. This property returns Completed in Apex, because Apex operations always run synchronously. | 62.0 |