---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f79d9eb241d4ef8ec1143a02d3e87bc34e78f0365ec2388ea922ec76710536
title: ESM_getCartItemsByView API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_getcartitemsbyview_api_65181.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_getcartitemsbyview_api_65181.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96a35f0b144ed273bd95ee95dcdd2e42b63a42bf3eea1cc6c86fbd87cf6f795
description: Retrieve quote line items for a given Quote ID as per the option selected in the Displaying list.
products:
  - Communications
release: "264"
---
# ESM\_getCartItemsByView API

Retrieve quote line items for a given Quote ID as per the option selected in the **Displaying** list.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_getCartItemsByView/
```

## HTTP Method

POST

## Request

```
{
  "cartId": "0Q05Y000006zOKCSA2"
}
```

## Response

```
{}
```