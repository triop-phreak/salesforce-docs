---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 359281419de6bfa9878ecbc3b406af19b2f4e2d57d47d4ba9cf138d1635c54f1
title: Get a Record Using an External ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/using-resources-retrieve-with-externalid.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/using-resources-retrieve-with-externalid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f8379b3e47a8745fe41327d42632b6fded7a52c4e19ca46e86021dd56741ba5
products:
  - Salesforce Platform
---

# Get a Record Using an External ID

You can use the GET method of the sObject Rows by External ID resource to get records with a specific external ID.

The following example assumes there is a Merchandise__c custom object with a MerchandiseExtID__c external ID field.

## Example usage for retrieving a Merchandise__c record using an external ID

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Merchandise__c/MerchandiseExtID__c/123 -H "Authorization: Bearer token"
```

## Example request body

none required

## Example response body

```nolang
{ 
    "attributes" : {
        "type" : "Merchandise__c",
        "url" : "/services/data/v68.0/sobjects/Merchandise__c/a00D0000008oWP8IAM"
     },
    "Id" : "a00D0000008oWP8IAM",
    "OwnerId" : "005D0000001KyEIIA0",
    "IsDeleted" : false,
    "Name" : "Example Merchandise",
    "CreatedDate" : "2012-07-12T17:49:01.000+0000",
    "CreatedById" : "005D0000001KyEIIA0",
    "LastModifiedDate" : "2012-07-12T17:49:01.000+0000",
    "LastModifiedById" : "005D0000001KyEIIA0",
    "SystemModstamp" : "2012-07-12T17:49:01.000+0000",
    "Description__c" : "Merch with external ID",
    "Price__c" : 10.0,
    "Total_Inventory__c" : 100.0,
    "Distributor__c" : null,
    "MerchandiseExtID__c" : 123.0
}
```

