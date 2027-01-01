---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 128716ae04f38baf43d732e1b9b36683030daaba2b90ba3573edf4412e650720
title: ESM_getRelatedProducts API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_getrelatedproducts_api_65197.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_getrelatedproducts_api_65197.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab5c1e05cb94022b7eb1ac34193406fad8bbb05ae5b255fa8e750e9fd86750a
description: Fetches the related Products QLI from a quote for a particular product relationship.
products:
  - Communications
release: "264"
---
# ESM\_getRelatedProducts API

Fetches the related Products QLI from a quote for a particular product relationship.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_getRelatedProducts/
```

## HTTP Method

POST

## Request

```
{
 “cartId”: “0Q0RN0000000kUt0AI”,
 “productRelationShipRuleId”: “a3RRN00000005lr”
}
```

## Response

```
{}
```