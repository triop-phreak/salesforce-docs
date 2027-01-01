---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be65bab9cab520291946f409ed02ba86c77c3ad2f2e4a29189374b4628fa6cc1
title: SendSubmitToOM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_sendsubmittoom_657208.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_sendsubmittoom_657208.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeda6131cdb9d90aec3e9209f57ddf98c3ede53c72a114d76fc5ff2f8d4bd1de
description: SendSubmitToOM is a Vlocity open interface that is required to send Submit requests to the order management system using an invokeMethod() call and the sendRequest method.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# SendSubmitToOM

SendSubmitToOM is a Vlocity open interface that is required to send Submit requests to the order management system using an invokeMethod() call and the sendRequest method.

SendSubmitToOM is only applicable if OdinStandardAPIHandler is used as the implementation for the OdinAPIHandler interface.

## Input Parameters

methodName

Required

Type: String

The name of the method to execute: sendRequest

inputMap

Required

Type: Map<String, Object>

The input map contains submitOrderRequest, with its value being the VlocitySubmitOrderRequest object

## Output Parameters

outputMap: Contains submitOrderResponse, with its value being the JSON string response from the order management system

Sample outputMap

```
outputMap.put('submitOrderResponse', '{"orderId": "8011U000000Tq5l", "state": "Rejected", "reasonCode": "QUEUE-FULL", "reasonDescription": "The orders queue is full"}');
```