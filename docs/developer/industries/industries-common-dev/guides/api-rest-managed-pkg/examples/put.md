---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91d761c0b1af2bffd3e8a6262b375575f5c9ef9c3ebfc2f4d8c44f0c6023aef9
title: Put Operation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/api-rest-managed-pkg/examples/put.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/put.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f35f11706d95f0f936e27f2ecdd4e71af81b33a2917b816ff194556db93b17c
products:
  - Industry Solutions
---

# Put Operation

Make updates to individuals in your org, one at a time or in groups.

The PUT method allows partial updates, so if some updates fail but others succeed, the successful updates aren’t rolled back. This behavior is different than POST, which is to roll back all changes if there is any error. The individual’s ID value, `individualid__c`, uniquely identifies the record, so you must always include it in the request body. If you omit the ID value, the update request is ignored for that individual.

In the [POST](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/post.md) example, we created two records. Now let’s modify those individuals to change their email addresses, again using an org with the namespace `clinic01`. The PUT method is `/services/apexrest/clinic01/v1/individual/`.

Here’s the request body that identifies the individuals and lists the values to update.

**tip:** Use the GET method with a duration of one day to retrieve the `individualid__c` values.



```nolang
{
  "individuals" :
  [
    {
      "individualid__c" : "001B000000AfFR6IAN1455067013084",
      "email" : "RJ@yahoo.com"
    },
    {
      "individualid__c" : "001B000000AfFR7IAN1455067013084",
      "email" : "James@yahoo.com"
    }
  ]
}

```

Here’s the complete response.



```nolang
{
  "statusCode" : 4,
  "responseBody" :
  {
    "001B000000AfFR7IAN1455067013084" :
    {
      "errorFields" : "",
      "errorMessage" : "",
      "individualUpdated" : "true"
    },
    "001B000000AfFR6IAN1455067013084" :
    {
      "errorFields" : "",
      "errorMessage" : "",
      "individualUpdated" : "true"
    }
  },
  "message" : "Individuals Updated,Please check response body for detailed update status"
}
```

The [status code](https://developer.salesforce.com/docs/industries/industries-common-dev/quickstart/status-codes.md) of 4 tells us that the update operation was successful. Looking at the `individualUpdated` values in the response body tells us that all the updates were successful.
