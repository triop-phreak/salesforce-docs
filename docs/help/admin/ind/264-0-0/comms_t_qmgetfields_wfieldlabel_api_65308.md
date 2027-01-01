---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 967daff207fc7761e5805d039314caea75501546b9dddbce2a1e78d7b87a5fa8
title: QMgetFields_WFieldLabel API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_qmgetfields_wfieldlabel_api_65308.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_qmgetfields_wfieldlabel_api_65308.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 745a36cd1edb2132e3c3caa98f5917fd7776d1239276abdb275af00165693818
description: Get the field set with fields and labels for the quote members.
products:
  - Communications
release: "264"
---
# QMgetFields\_WFieldLabel API

Get the field set with fields and labels for the quote members.

This API is used with the QuoteMemberGetFields Vlocity Integration Procedure (VIP) to get the quote member's fields and labels based on the FieldSetType parameter, which can have a value of Location or Subscriber.

## URI

```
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