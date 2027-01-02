---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1c2d09b1cad48bb9886b371ee990ed322e494a8f24f0108becf27f8ca1ef965
title: allOrNone Parameters in Composite and Collections Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-allornone.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-allornone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a88c9af004a51d86b8f33b13f73bd225fe667f14ca4c6374ca2fc243812933f
products:
  - Salesforce Platform
---

# `allOrNone` Parameters in Composite and Collections Requests

If a Composite request uses sObject Collections, there are two or more `allOrNone` parameters that can interact, one on the Composite request and one on each sObject Collections subrequest.

- If the Composite request has `allOrNone` set to `true`, then the all-or-none behavior also applies to each of the sObject Collections subrequests, overriding the value of `allOrNone` in the subrequests.
- If the Composite request has `allOrNone` set to `false`, then each sObject Collections subrequest behaves according to its value of `allOrNone`.

Consider, for example, what happens with this job where a Composite request includes two items: an sObject Collections request and a request to create a Contact. The sObject Collections request tries to create two Accounts, one of which fails because there is already an existing Account with the same information.

```nolang
POST https://MyDomainName.my.salesforce.com/services/data/v68.0/composite -H "Authorization: Bearer token"

{
   "allOrNone" : outerFlag,
   "collateSubrequests" : false,
   "compositeRequest" : [
      {
         "method" : "POST",
         "url" : "/services/data/v68.0/composite/sobjects",
         "body" : {
            "allOrNone" : innerFlag,
            "records" : [
               {
                  "attributes" : { "type" : "Account" },
                  "Name" : "Northern Trail Outfitters",
                  "BillingCity" : "San Francisco"
               },
               {
                  "attributes" : { "type" : "Account" },
                  "Name" : "Easy Spaces",
                  "BillingCity" : "Calgary"
               }
            ]
         },
         "referenceId" : "newAccounts"
      },
      {
         "method" : "POST",
         "url" : "/services/data/v68.0/sObject/Contact",
         "body" : {
                "FirstName" : "John",
                "LastName" : "Smith"
         },
         "referenceId" : "newContact"
      }
   ]
}
```

The `outerFlag` and `innerFlag` parameters are either `true` or `false`, which leads to four possible cases.

**Case 1: `outerFlag` = `false`, `innerFlag` = `false`**

In this case, neither request has `allOrNone` set to `true`, so neither request is rolled back. One account is created and one fails.

![diagram of results for this case](https://developer.salesforce.com/media/api-rest/all_or_none.composite.false_false.png)

**Case 2: `outerFlag` = `false`, `innerFlag` = `true`**

In this case, the inner sObject Collections request has `allOrNone` set to `true`, so it is rolled back. The outer Composite request is not rolled back.

![diagram of results for this case](https://developer.salesforce.com/media/api-rest/all_or_none.composite.false_true.png)

**Case 3: `outerFlag` = `true`, `innerFlag` = `true`**

In this case, both requests have `allOrNone` set to `true`, so they are both rolled back.

![diagram of results for this case](https://developer.salesforce.com/media/api-rest/all_or_none.composite.true_true.png)

**Case 4: `outerFlag` = `true`, `innerFlag` = `false`**

The response body for this case is:

```nolang
{
   "compositeResponse" : [
      {
         "body" : [
            {
               "id" : "001R00000066cndIAA",
               "success" : true,
               "errors" : [ ]
            },
            {
               "success" : false,
               "errors" : [
                  {
                     "statusCode" : "DUPLICATES_DETECTED",
                     "message" : "Use one of these records?",
                     "fields" : [ ]
                  }
               ]
            }
         ],
         "httpHeaders" : { },
         "httpStatusCode" : 200,
         "referenceId" : "collection1"
      },
      {
         "body" : [
            {
               "errorCode" : "PROCESSING_HALTED",
               "message" : "The transaction was rolled back since another operation in the same transaction failed."
            }
         ],
         "httpHeaders" : { },
         "httpStatusCode" : 400,
         "referenceId" : "newContact"
      }
   ]
}
```

In this case, the inner sObject Collections request has `allOrNone` set to `false`, so it is not immediately rolled back. However, the outer Composite request has `allOrNone` set to `true` so it is rolled back, which also rolls back the inner sObject Collections request.

![diagram of results for this case](https://developer.salesforce.com/media/api-rest/all_or_none.composite.true_false.png)

**note:** Even though the response body for sObject Collections request shows `"success" : true` for the creation of the first Account, the fact that the Composite request is rolled back means that the Account creation is rolled back. The final result is that the new Account is _not_ created.
