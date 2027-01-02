---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca68bcd230dfa477597b8dfc2d40010be92e465b71428c97b4f7acc7a10be552
title: member_upload API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-member-upload-api-65289.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-member-upload-api-65289.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d7d9ad51e54fad23dd3aa7f58bda2f9581478efa03eb74aad68c29dac2e58b4
products:
  - Industry Solutions
---

# member_upload API

Upload a CSV file with new subscribers or locations.

This API is used with the UploadMembers Vlocity Integration Procedure (VIP) to upload a file with subscriber and location details to be inserted or updated.

## URI


```nolang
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

