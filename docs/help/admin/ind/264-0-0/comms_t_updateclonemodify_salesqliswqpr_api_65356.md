---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3b24563138639400f77bee6f76e1127e2d5f4ed6ab692d1f150c9f06452e18f
title: UpdateCloneModify_SalesQLIsWQPR API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_updateclonemodify_salesqliswqpr_api_65356.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_updateclonemodify_salesqliswqpr_api_65356.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c98bef8c4d293255348857f4daf27300ef469da1cc3fa897c49b3db78dfe1887
description: Updates, clones, or modifies the quote line items for a given cart ID, group ID, quote member ID, or quote ID.
products:
  - Communications
release: "264"
---
# UpdateCloneModify\_SalesQLIsWQPR API

Updates, clones, or modifies the quote line items for a given cart ID, group ID, quote member ID, or quote ID.

This API moves quote line items for editing from the working cart to the sales cart.

## URI

```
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