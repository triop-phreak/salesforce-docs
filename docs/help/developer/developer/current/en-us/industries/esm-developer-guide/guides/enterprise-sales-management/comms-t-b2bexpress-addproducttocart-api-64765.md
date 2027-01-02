---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 132d23268abe195dcf7eadb82e982786f36c40f918c5994e59ac6443e7b626df
title: b2bExpress_AddProductToCart API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-addproducttocart-api-64765.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-addproducttocart-api-64765.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 828dc7230166328b52518f2b67d2f0570fff747c42afc06c8c1b052ca81edc57
products:
  - Industry Solutions
---

# b2bExpress_AddProductToCart API

Add a product to a working cart.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_AddProductToCart/
```

## HTTP Method

POST

## Request


```nopage
{
	"QuoteId": "",
	"itemId": ""
}

```

## Response

This API returns the details of the working cart. The response can run into hundreds of lines.

