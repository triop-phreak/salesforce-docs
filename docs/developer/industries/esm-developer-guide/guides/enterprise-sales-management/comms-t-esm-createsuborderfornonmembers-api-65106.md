---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9111c0a1d77aaf44c3a6e1c5c2c9087af60e9cd2ebcdf74d8b600703f96e8b5e
title: ESM_CreateSubOrderForNonMembers API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-createsuborderfornonmembers-api-65106.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-createsuborderfornonmembers-api-65106.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 149a4c4ef1858a6c78934564d6b78e0e4c56f6ca5484ff3870566f28ba507b89
products:
  - Industry Solutions
---

# ESM_CreateSubOrderForNonMembers API

Create a sub-order for line items without any members or groups using ESM CreateOrder API.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_CreateSubOrderForNonMembers/
```

## HTTP Method

POST

## Request

```
{
“AccountId”: “”,
“LineItemIds”: “”,
“MasterOrderId”: “”,
“QuoteId”: “”,
“SORecordTypeId”: “”
}
```

## Response

```
{
“SubOrderId”: “”
}
```

