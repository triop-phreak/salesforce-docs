---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33ae115c676b128dae7bf2c394b383377a0f70d243db4f57786c751ce659a77b
title: ESM_CreateSubOrderForNonMembers API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_createsuborderfornonmembers_api_65106.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_createsuborderfornonmembers_api_65106.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda116b404f11026a9c1259df082b98c1e677f3f17a55b8595eed82e8175e78a
description: Create a sub-order for line items without any members or groups using ESM CreateOrder API.
products:
  - Communications
release: "264"
---
# ESM\_CreateSubOrderForNonMembers API

Create a sub-order for line items without any members or groups using ESM CreateOrder API.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_CreateSubOrderForNonMembers/
```

## HTTP Method

POST

## Request

```
{
“AccountId”: “”,
“LineItemIds”: “”,
“MasterOrderId”: “”,
“QuoteId”: “”,
“SORecordTypeId”: “”
}
```

## Response

```
{
“SubOrderId”: “”
}
```