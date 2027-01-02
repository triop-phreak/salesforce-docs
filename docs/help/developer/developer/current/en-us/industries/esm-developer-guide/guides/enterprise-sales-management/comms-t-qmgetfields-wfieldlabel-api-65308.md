---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67babc4439c06c77599e43e8bd6f3b9962c60f7d0ed68ea64660f0118e641216
title: QMgetFields_WFieldLabel API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-qmgetfields-wfieldlabel-api-65308.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-qmgetfields-wfieldlabel-api-65308.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6cf0d88d30a4857a190e2cf9b1b2dacce7d83bc48968fd5e5b7df5716c2857c
products:
  - Industry Solutions
---

# QMgetFields_WFieldLabel API

Get the field set with fields and labels for the quote members.

This API is used with the QuoteMemberGetFields Vlocity Integration Procedure (VIP) to get the quote member's fields and labels based on the FieldSetType parameter, which can have a value of Location or Subscriber.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/QMgetFields_WFieldLabel/
```

## HTTP Method

POST

## Request Body

```
{
  "FieldSetType": "Subscriber"
}
```

## Response

```
{
  "QMFSFields": [{
    "label": "Title",
    "name": "Title__c"
  },
  {
    "label": "First Name",
    "name": "FirstName__c"
  },
  {
    "label": "Last Name",
    "name": "LastName__c"
  },
  {
    "label": "MSISDN",
    "name": "MSISDN__c"
  },
  {
    "label": "Email",
    "name": "Email__c"
  }]
}
```

