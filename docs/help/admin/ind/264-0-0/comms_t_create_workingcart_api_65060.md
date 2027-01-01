---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dea3155dd5e0092085f28e5380138add71e566aa7c0c39dd6752f63510ef8e9
title: create_WorkingCart API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_workingcart_api_65060.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_workingcart_api_65060.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d79592e401276f371043626de4f1c454bf81cbd689c18fa2d123d59006b4128
description: Create a working cart quote based on a sales quote.
products:
  - Communications
release: "264"
---
# create\_WorkingCart API

Create a working cart quote based on a sales quote.

This API is used with the CreateWorkingCartQuote Vlocity Integration Procedure (VIP) to create a working cart based on the SalesQuoteId parameter value.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/create_WorkingCart/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```

## Response

```
{
  "WorkingCartId": "0Q03h000000Tu7uCAC",
  "SalesQuoteId": "0Q03h000000TpbH"
}
```