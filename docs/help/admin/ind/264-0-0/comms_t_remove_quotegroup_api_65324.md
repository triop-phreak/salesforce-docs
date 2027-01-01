---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039e12bc8fd912972729693bf91fa8a707ddc657ef6e0eb929d5b3a24fb6e024
title: Remove_QuoteGroup API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_remove_quotegroup_api_65324.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_remove_quotegroup_api_65324.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7c0e6262e03339c1f229304ee8fbc1522dff0f75e620bd5f86921ab32762ec
description: Remove the quote group from the enterprise quote.
products:
  - Communications
release: "264"
---
# Remove\_QuoteGroup API

Remove the quote group from the enterprise quote.

This API is used with the RemoveQuoteGroup Vlocity Integration Procedure (VIP) to remove the specified quote group from the enterprise quote.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/Remove_QuoteGroup/
```

## HTTP Method

POST

## Request Body

```
{
  "EnterpriseQuoteId": "0Q05w000001xko7",
  "QuoteGroupId": "a455w000001vak5"
}
```

## Response

```
{
  "EnterpriseQuoteId": "0Q05w000001xko7"
}
```