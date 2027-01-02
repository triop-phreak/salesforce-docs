---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d15dee1486cd12c6ae9538955a0e0cec92f0091de30772c461847b5ba03296
title: TMFTMForumTransformProductOrderRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF622/DR/TMFTMForumTransformProductOrderRequest.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformProductOrderRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a0aa8f5249bc8562f9820f50d0b44aa54bf10e67ea712f9f6160e0f9ae19e2e
products:
  - Communications
---
# TMFTMForumTransformProductOrderRequest

This Data Mapper is responsible for transforming the request from TMForum data model to Vlocity Data Model for ProductOrder POST and GET API

## Input JSON

```@json
{
    "requestedStartDate": "2019-05-03T08:13:59.506Z",
    "requestedCompletionDate": "2019-05-02T08:13:59.506Z",
    "relatedParty": [
      {
        "role": "",
        "name": "Test Sh1",
        "id": "CD451791",
        "href": "https://host:port/partyManagement/v4/individual/456-dd-df45",
        "@type": "RelatedParty",
        "@referredType": "account"
      }
    ],
    "productOrderItem": [
      {
        "quantity": 1,
        "id": "205ccd31-5934-766e-848f-0bff644e6338",
        "action": "add",
        "@type": "ProductOrderItem"
      }
    ],
    "priority": "1",
    "note": [
      {
        "text": "This is a TMF product order illustration",
        "id": "1",
        "date": "2019-04-30T08:13:59.509Z",
        "author": "Jean Pontus"
      }
    ],
    "externalId": "PO-456",
    "description": "Product Order illustration sample",
    "channel": [
      {
        "role": "Used channel for order capture",
        "name": "Online chanel",
        "id": "1"
      }
    ],
    "category": "B2C product order",
    "@type": "ProductOrder"
  }
```

## Output JSON

```@json
{
  "relatedParty": [
    {
      "SObjectField": "dev_rkr__VendorAccountId__c",
      "SObject": "Account",
      "Name": "Test Sh1",
      "AccountNumber": "CD451791"
    }
  ],
  "productOrderItem": [
    {
      "billingAccount": {
        "role": "Billing"
      },
      "quantity": 1,
      "action": "add",
      "dev_rkr__GlobalGroupKey__c": "205ccd31-5934-766e-848f-0bff644e6338"
    }
  ],
  "effectiveDate": "2019-05-03T08:13:59.506Z",
  "OrderReferenceNumber": "PO-456",
  "Description": "Product Order illustration sample",
  "Catalog": "B2C product order",
  "@type": "ProductOrder",
  "dev_rkr__RequestedStartDate__c": "2019-05-03T08:13:59.506Z",
  "dev_rkr__RequestedCompletionDate__c": "2019-05-02T08:13:59.506Z",
  "dev_rkr__Notes__c": "id:1;date:2019-04-30T08:13:59.509Z;text:This is a TMF product order illustration",
  "dev_rkr__OriginatingChannel__c": "Online chanel"
}
```
