---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bcabbc9959dd3d924402b006ee7ac2c08e7cc8aeffdffb9e8113263c38f76ac
title: update_QGroupName API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_update_qgroupname_api_65372.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_update_qgroupname_api_65372.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d4722f75e286a3f5e0983263e6fd92aa09b82ffedd3904ab3cf5d82b4f2640a
description: Update the name of the quote group.
products:
  - Communications
release: "264"
---
# update\_QGroupName API

Update the name of the quote group.

This API is used with the UpdateQuoteGroupName Vlocity Integration Procedure (VIP) to change the name of the quote group.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/update_QGroupName/
```

## HTTP Method

POST

## Request Body

```
{
  "SalesQuoteId": "0Q03h000000Tu4q",
  "QuoteGroupId": "Exec-East",
  "NewGroupName": "Exec-East1"
}
```

## Response

```
{
  "QuoteGroupId": "a5L3h0000004nDsEAI",
  "GroupName": "Exec-East1"
}
```