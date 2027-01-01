---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cf8e86e2b471cdcb0f7794eaa1b1673bec84c47a785ec02fdc4b4e8f8107f2b
title: member_upload API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_member_upload_api_65289.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_member_upload_api_65289.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39c908ad910046da2c623365a20a6946b8bc470916e275f9b41a3d2dd4a7f5e8
description: Upload a CSV file with new subscribers or locations.
products:
  - Communications
release: "264"
---
# member\_upload API

Upload a CSV file with new subscribers or locations.

This API is used with the UploadMembers Vlocity Integration Procedure (VIP) to upload a file with subscriber and location details to be inserted or updated.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/member_upload/
```

## HTTP Method

POST

## Sample Insert Request Body

```
{
  "QuoteId__c": "0Q05w000001sayRCAQ",
  "members": [{
    "StreetAddress__c": "123 Main St",
    "Address1__c": "Suite 415",
    "City__c": "San Francisco",
    "State__c": "CA",
    "PostalCode__c": "94102",
    "Country__c": "USA",
    "Title__c": "VP",
    "FirstName__c": "Mary",
    "LastName__c": "Sommer",
    "Email__c": "msommer@test.com",
    "MemberType__c": "Location",
    "MSISDN__c": "1234564567",
    "Id": ""
  },
  {
    "StreetAddress__c": "1480 SantaClara St",
    "Address1__c": "Suite 415",
    "City__c": "Santa Clara",
    "State__c": "CA",
    "PostalCode__c": "95050",
    "Country__c": "USA",
    "Title__c": "EVP",
    "FirstName__c": "Tom",
    "LastName__c": "Hanks",
    "Email__c": "thanks@test.com",
    "MemberType__c": "Location",
    "MSISDN__c": "123456489",
    "Id": ""
  }]
}
```

## Sample Update Request Body

```
{
  "QuoteId__c": "0Q05w000001sayRCAQ",
  "members": [{
    "StreetAddress__c": "123 Main St",
    "Address1__c": "Suite 415",
    "City__c": "San Francisco",
    "State__c": "CA",
    "PostalCode__c": "94102",
    "Country__c": "USA",
    "Title__c": "VP",
    "FirstName__c": "Mary",
    "LastName__c": "Sommer",
    "Email__c": "msommer@test.com",
    "MemberType__c": "Location",
    "MSISDN__c": "1234564567",
    "Id": "a5X5w000000KWkc"
  },
  {
    "StreetAddress__c": "1480 SantaClara St",
    "Address1__c": "Suite 415",
    "City__c": "Santa Clara",
    "State__c": "CA",
    "PostalCode__c": "95050",
    "Country__c": "USA",
    "Title__c": "EVP",
    "FirstName__c": "Tom",
    "LastName__c": "Hanks",
    "Email__c": "thanks@test.com",
    "MemberType__c": "Location",
    "MSISDN__c": "123456489",
    "Id": "a5X5w000000KWkc"
  }]
}
```

## Response

```
{
  "Members": [{
    "UpsertSuccess": true,
    "Id": "a5X5w000002KqC9EAK",
    "QuoteId__c": "0Q05w000001sayRCAQ",
    "Title__c": "VP",
    "Address1__c": "Suite 415",
    "Name": "Mary Sommer",
    "MemberType__c": "Location",
    "StreetAddress__c": "123 Main St",
    "State__c": "CA",
    "PostalCode__c": "94102",
    "MSISDN__c": "1234564567",
    "LastName__c": "Sommer",
    "FirstName__c": "Mary",
    "Email__c": "msommer@test.com",
    "Country__c": "USA",
    "City__c": "San Francisco"
  },
  {
    "UpsertSuccess": true,
    "Id": "a5X5w000002KqCAEA0",
    "QuoteId__c": "0Q05w000001sayRCAQ",
    "Title__c": "EVP",
    "Address1__c": "Suite 415",
    "Name": "Tom Hanks",
    "MemberType__c": "Location",
    "StreetAddress__c": "1480 SantaClara St",
    "State__c": "CA",
    "PostalCode__c": "95050",
    "MSISDN__c": "123456489",
    "LastName__c": "Hanks",
    "FirstName__c": "Tom",
    "Email__c": "thanks@test.com",
    "Country__c": "USA",
    "City__c": "Santa Clara"
  }]
}
```