---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ced6cdd5a81ee7abcd9cee85ac3140b9e8437cca98cabfbfb0c849f66c2262d7
title: b2bExpress_SalesOrder API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_salesorder_api_64842.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_salesorder_api_64842.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4001b461655b547d5821b06e2f3119c85a2dd85b20e90ff776cf9fb9c8eb7de6
description: Create orders for the given quote ID and account ID. This API returns the principal order ID.
products:
  - Communications
release: "264"
---
# b2bExpress\_SalesOrder API

Create orders for the given quote ID and account ID. This API returns the principal order ID.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_SalesOrder/
```

## HTTP Method

POST

## Request

```
{
 “Quote”: {
 “vlocity_srnna46__DefaultBillingAccountId__c”: “001RO000002bM5rYAE”,
 “vlocity_srnna46__DefaultServiceAccountId__c”: “001RO000002wAYXYA2”,
 “AccountId”: “001RO000002yy1KYAQ”,
 “Id”: “0Q0RO0000000jp60AA”,
 “RecordTypeId”: “012RO0000004X2GYAU”
 }
}
```

## Response

```
{
 “MasterOrderId”: “8014x000000PSFBAA4"
}
```