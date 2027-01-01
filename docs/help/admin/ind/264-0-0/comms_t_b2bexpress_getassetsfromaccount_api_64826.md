---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dedbee7a26fbc74f7aaada8fd0003f399821526170153c09a032fced7496c034
title: b2bExpress_getAssetsFromAccount API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_getassetsfromaccount_api_64826.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_getassetsfromaccount_api_64826.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f66b170ab7bee2f11fbdcf2ccd527f12fb9cf95692b1b38d3bae4889e435f61
description: Get child assets for a given account ID, root asset ID, and page size.
products:
  - Communications
release: "264"
---
# b2bExpress\_getAssetsFromAccount API

Get child assets for a given account ID, root asset ID, and page size.

This API is used to get child assets for a given account ID, root asset ID, and page size. This API uses the getAssetsByAccount() method from the CpqAppHandler class.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_getAssetsFromAccount/
```

## HTTP Method

POST

## Request

```
{
	"accountId": "0015Y00002doyzqQAA",
	"lastAssetId": "02i5Y00000Xrw0QQAR",
	"pageSize": "1"
}
```

## Response

This API returns the details of the assets in an account. The response can run into hundreds of lines.