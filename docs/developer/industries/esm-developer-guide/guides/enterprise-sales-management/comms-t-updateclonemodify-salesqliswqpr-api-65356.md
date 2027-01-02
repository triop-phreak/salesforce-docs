---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8869cd07260f37146c0bd8ab33241cf46d0ed872851738f23913a1c66e4fd3dd
title: UpdateCloneModify_SalesQLIsWQPR API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-updateclonemodify-salesqliswqpr-api-65356.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-updateclonemodify-salesqliswqpr-api-65356.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced293741877e80c995f3443163411fd132ea0d34460ca3a6cbe366b2d1856b4
products:
  - Industry Solutions
---

# UpdateCloneModify_SalesQLIsWQPR API

Updates, clones, or modifies the quote line items for a given cart ID, group ID, quote member ID, or quote ID.

This API moves quote line items for editing from the working cart to the sales cart.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/UpdateCloneModify_SalesQLIsWQPR/

```

## HTTP Method

POST

## Request

```
{
	"GroupCartId": "0Q03g000000XiIaCAK",
	"GroupId": null,
	"MemberId": "a5X3g000000CjX0EAK",
	"SalesQuoteId": "0Q03g000000XiI6CAK",
	"itemIds": [{
		"Id": "0QL3g000000TbEXGA0"
	}]
}

```

## Response

```
{}
```

