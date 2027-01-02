---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50d694bd03685edd33c59cee90a5fea3340b394f5a53b41796b2529a32706871
title: create_WorkingCart API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-create-workingcart-api-65060.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-workingcart-api-65060.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcca142707cae37cf0b1099bb1e53e697e32250d0f5bf54df8085b8c6b319136
products:
  - Industry Solutions
---

# create_WorkingCart API

Create a working cart quote based on a sales quote.

This API is used with the CreateWorkingCartQuote Vlocity Integration Procedure (VIP) to create a working cart based on the SalesQuoteId parameter value.

## URI


```nolang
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

