---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cf69e0ce869da8cc15701676acea468879d4ba4f9dc4a43a0189457f6657f74
title: b2bExpress_SalesOrder API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-salesorder-api-64842.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-salesorder-api-64842.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c42428d9e6690bc3147cb615d5ffbe39eb23f7022c25cdb5dfc81f67622d350d
products:
  - Industry Solutions
---

# b2bExpress_SalesOrder API

Create orders for the given quote ID and account ID. This API returns the principal order ID.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_SalesOrder/
```

## HTTP Method

POST

## Request


```nopage
{
 “Quote”: {
 “vlocity_srnna46__DefaultBillingAccountId__c”: “001RO000002bM5rYAE”,
 “vlocity_srnna46__DefaultServiceAccountId__c”: “001RO000002wAYXYA2”,
 “AccountId”: “001RO000002yy1KYAQ”,
 “Id”: “0Q0RO0000000jp60AA”,
 “RecordTypeId”: “012RO0000004X2GYAU”
 }
}

```

## Response


```nopage
{
 “MasterOrderId”: “8014x000000PSFBAA4"
}

```

