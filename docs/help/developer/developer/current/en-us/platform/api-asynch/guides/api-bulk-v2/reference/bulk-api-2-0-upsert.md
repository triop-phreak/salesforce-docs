---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5df3b324a5d460645b22e8a2781ba7a62e4d2987a94f736e438646c3412538a8
title: Upsert Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/reference/bulk-api-2-0-upsert.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-upsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c7dfa3f7655d893a8749f4ef3f0d26dbd5a229ecfa06a7d7c4e93fa849f1f7b
products:
  - Salesforce Platform
---

# Upsert Records

Create records or update existing records (upsert) based on an ID, or the value of a specified external ID field.

-   If the external ID isn’t matched, then a new record is created according to the request body.
-   If the external ID is matched one time, then the record is updated according to the request body.
-   If the external ID is matched multiple times, then a 300 error is reported, and the record isn’t created or updated.

The following sections show you how to work with the external ID resource to retrieve records by external ID and upsert records.

## Upserting New Records with an External ID

This example uses the PATCH method to insert a new record. It assumes that an external ID field, “customExtIdField__c,” has been added to Account. It also assumes that an Account record with a customExtIdField value of 11999 doesn’t already exist.

Note that in this example, we're able to create the job and upload the record data in a single call.

**Example for upserting a record that doesn’t yet exist**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/customExtIdField__c/11999 -H 'Authorization: Bearer 00DE0X0A0M0PeLE!AQcAQH0dMHEXAMPLEzmpkb58urFRkgeBGsxL_QJWwYMfAbUeeG7c1EXAMPLEDUkWe6H34r1AAwOR8B8fLEz6nEXAMPLE' -H "Content-Type: application/json" -H "X-PrettyPrint:1" -d @newrecord.json -X POST
```

**Example JSON request body newrecord.json file**

```nolang
{
    "Name" : "California Wheat Corporation",
    "Type" : "New Customer"
}
```

**Example JSON response**

The successful response is:

```nolang
{
 "id":"0018a00001rBqb8AAC",
 "success":true,
 "errors":[],
 "created":true
 }

```

The HTTP status code is 201 (Created).

**note:** The `created` parameter is present in the response in API version 46.0 and later. It doesn't appear in earlier versions.

**Error responses**

Incorrect external ID field:

```nolang
{
    "message" : "The requested resource does not exist",
    "errorCode" : "NOT_FOUND"
}

```

## Upserting Existing Records with an External ID

This example uses the PATCH method to update an existing record. It assumes that an external ID field, “customExtIdField__c,” has been added to Account and an Account record with a customExtIdField value of 11999 exists. The request uses updates.json to specify the updated field values.

**Example of upserting an existing record**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/customExtIdField__c/11999 -H "Authorization: Bearer token" -H "Content-Type: application/json" -d @updates.json -X PATCH
```

**Example JSON request body updates.json file**

```nolang
{
    "BillingCity" : "San Francisco"
}

```

**Example JSON response**

In API version 46.0 and later, the HTTP status code is 200 (OK) and the successful response is:

```nolang
{
    "id" : "001D000000Kv3g5IAB",
    "success" : true,
    "errors" : [ ],
    "created": false
}
```

In API version 45.0 and earlier, the HTTP status code is 204 (No Content) and there isn’t a response body.

**Error responses**

If the external ID value isn't unique, an HTTP status code 300 is returned, plus a list of the records that matched the query.

If the external ID field doesn't exist, an error message and code is returned:

```nolang
{
    "message" : "The requested resource does not exist",
    "errorCode" : "NOT_FOUND"
}

```

## Inserting New Records Using `Id` as the External ID

This example uses the POST method as a special case to insert a record where the `Id` field is treated as the external ID. Because the value of `Id` is `null`, it’s omitted from the request. This pattern is useful when you’re writing code to upsert multiple records by different external IDs and you don’t want to request a separate resource. POST using `Id` is available in API version 37.0 and later.

**Example of inserting a record that doesn’t yet exist**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/Id -H "Authorization: Bearer token" -H "Content-Type: application/json" -d @newrecord.json -X POST
```

**Example JSON request body newrecord.json file**

```nolang
{
    "Name" : "California Wheat Corporation",
    "Industry" : "Agriculture"
}
```

**Example JSON response**

The successful response is:

```nolang
{
    "id" : "001D000000Kv3g5IAB",
    "success" : true,
    "errors" : [ ],
    "created": true
}
```

The HTTP status code is 201 (Created).

**note:** The `created` parameter is present in the response in API version 46.0 and later. It doesn't appear in earlier versions.

