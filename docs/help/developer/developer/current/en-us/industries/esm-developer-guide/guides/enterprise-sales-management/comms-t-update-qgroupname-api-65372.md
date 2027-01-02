---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84585d5a19d0f80a70325df3be96f4255046168feb2be318da178235c149981f
title: update_QGroupName API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-update-qgroupname-api-65372.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-update-qgroupname-api-65372.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c81031983aca97b2686e0993b5a9728755e1c20697a88dade3d007a50dc266b8
products:
  - Industry Solutions
---

# update_QGroupName API

Update the name of the quote group.

This API is used with the UpdateQuoteGroupName Vlocity Integration Procedure (VIP) to change the name of the quote group.

## URI


```nolang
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

