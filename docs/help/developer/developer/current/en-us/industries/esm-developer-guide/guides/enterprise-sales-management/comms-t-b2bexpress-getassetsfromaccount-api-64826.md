---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 618fb7062cb1ad48a29fa311dba54aac5a12da048d5a44ee943b6a32e3c241cc
title: b2bExpress_getAssetsFromAccount API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-getassetsfromaccount-api-64826.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-getassetsfromaccount-api-64826.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2705a8c91cfd72ab5f9c2ca508eb0a6ce5b53e6d564456b5f0cf608aac047c6
products:
  - Industry Solutions
---

# b2bExpress_getAssetsFromAccount API

Get child assets for a given account ID, root asset ID, and page size.

This API is used to get child assets for a given account ID, root asset ID, and page size. This API uses the getAssetsByAccount() method from the CpqAppHandler class.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_getAssetsFromAccount/
```

## HTTP Method

POST

## Request


```nopage
{
	"accountId": "0015Y00002doyzqQAA",
	"lastAssetId": "02i5Y00000Xrw0QQAR",
	"pageSize": "1"
}
```

## Response

This API returns the details of the assets in an account. The response can run into hundreds of lines.

