---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e18290ad09089215be18f88e066267f1d4a8c777670468283274a7ef5e51f8ff
title: Post Operation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/api-rest-managed-pkg/examples/post.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b98a240487bc857b4925ffa3865e03ef96f6eea07ac410635fe94c2cc46578ff
products:
  - Industry Solutions
---

# Post Operation

Create individuals one at a time or in batches. Use the POST method to create individuals in your org. You can create more than one individual at a time, but it’s an all-or-none operation. If an error occurs while creating any individual’s record, no individuals are created.

Individuals are created using a map of field names and field values. You include only the fields that must have values in your org. Here’s an example that creates two individuals with minimal information, using an org with the namespace `clinic01`.



```nolang
/services/apexrest/clinic01/v1/individual/
```

Here’s the request body that defines the individuals to add. `lastname` is required here because it’s required by the Salesforce Contact object. Contact is the parent object of an individual.



```nolang
{
"individuals":
  [
    {
      "firstname" : "Robert",
      "lastname" : "Jones",
      "Email" : "RJ@gmail.com",
      "SourceSystemId__c" : "abc-123-4567"
    },
    {
      "firstname" : "Virgil",
      "lastname" : "James",
      "Email" : "James@gmail.com",
      "SourceSystemId__c" : "xyz-789-1234"
    }
  ]
}
```

The complete response contains all the individual’s fields, including the ones we didn’t set. The unset fields are omitted in this response for brevity.



```nolang
{
  "statusCode" : 2,
  "responseBody" :
  [
    {
      "email" : "RJ@gmail.com",
      "firstname" : "Robert",
      "lastname" : "Jones",
      "accountid" : "001B000000AfFR6IAN",
      "clinic01__individualtype__c" : "Individual",
      "clinic01__sourcesystemid__c" : "abc-123-4567",
      "clinic01__primarycontact__c" : "003B0000006A5QKIA0",
      "recordtypeid" : "012B00000006W3cIAE",
      "id" : "003B0000006A5QKIA0"
    },
    {
      "email" : "James@gmail.com",
      "firstname" : "Virgil",
      "lastname" : "James",
      "accountid" : "001B000000AfFR7IAN",
      "clinic01__individualtype__c" : "Individual",
      "clinic01__sourcesystemid__c" : "xyz-789-1234",
      "clinic01__primarycontact__c" : "003B0000006A5QLIA0",
      "recordtypeid" : "012B00000006W3cIAE",
      "id" : "003B0000006A5QLIA0"
    }
  ],
  "message" : "Number of Individuals created successfully: 2"
}
```

**note:** The `clinic01__individualtype__c` field represents the custom field, `individualtype__c`, which is for Salesforce internal-use only.

The [status code](https://developer.salesforce.com/docs/industries/industries-common-dev/quickstart/status-codes.md) of 2 tells us that the create operation was successful, and the message confirms it.
