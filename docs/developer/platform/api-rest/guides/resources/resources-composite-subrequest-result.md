---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf3acc6e6ee73716e074c994a99b2cd62296d5cf762a9f4159df97fd05318b0
title: Composite Subrequest Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-subrequest-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-subrequest-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae376422c428af448ba8032dbd174175ce4da73fd45abe9ee10eae8613e2b70b
products:
  - Salesforce Platform
---

# Composite Subrequest Result

The composite subrequest result describes the result for a subrequest.

## Properties

| Name             | Type                                                     | Description                                                                                                                                                                                                                                                                                 |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `body`           | The type depends on the response type of the subrequest. | The response body of this subrequest. See the documentation for the subrequest resource for more information. If the subrequest returns an error, the body includes the error code and message. For more details on error responses, see [Status Codes and Error Responses](https://developer.salesforce.com/docs/platform/api-rest/guide/errorcodes.md). |
| `httpHeaders`    | Map\<String, String>                                     | Response headers and their values for this subrequest. The Composite resource doesn’t support the Content-Length header, so subrequest responses don’t include this header and neither does the top-level response.                                                                         |
| `httpStatusCode` | Integer                                                  | An HTTP status code for this subrequest. If `allOrNone` is set to true in the composite request and a subrequest returns an error, all other subrequests return the 400 HTTP status code.                                                                                                   |
| `referenceId`    | String                                                   | The reference ID specified in the subrequest. This property lets you easily associate subrequests with their results.                                                                                                                                                                       |

## Example

```nolang
{
   "body": {
      "id": "001R00000064wdtIAA",
      "success": true,
      "errors": []
   },
   "httpHeaders": {
      "Location": "/services/data/v68.0/sobjects/Account/001R00000064wdtIAA"
   },
   "httpStatusCode": 201,
   "referenceId": "refAccount"
}
```

The following example shows the response for a subrequest that had an error while trying to create a Contact:

```nolang
{
  "body" : [ {
    "message" : "Email: invalid email address: Not a real email address",
    "errorCode" : "INVALID_EMAIL_ADDRESS",
    "fields" : [ "Email" ]
  } ],
  "httpHeaders" : { },
  "httpStatusCode" : 400,
  "referenceId" : "badContact"
}
```

## Behavior and Responses If There Are Illegal Characters in Reference IDs

The `referenceId`s must not contain anything besides letters, numbers, and underscores (’\_’).

The API’s behavior if there are illegal characters depends on the API version and the release. (The pertinent API version that is used to make the composite request. That version isn’t necessarily the same as the API version specified in the `url` parameters in the subrequests.)

For example, consider the following request. It attempts to do the following:

- Create an account named “Cloudy Consulting”.
- Create a Contact, “Mary Smith”, linked to the Cloudy Consulting account.
- Create another new account, named “Easy Spaces”.

It has illegal characters in the first reference ID, `refNewAccount[1]`.

```nolang
{
  "allOrNone": false,
  "compositeRequest": [
    {
      "method": "POST",
      "body": {
        "name": "Cloudy Consulting"
      },
      "url": "/services/data/vXX.X/sobjects/Account/",
      "referenceId": "refNewAccount[1]"
    },
    {
      "method": "POST",
      "body": {
        "AccountId": "@{refNewAccount[1].id}",
        "FirstName": "Mary",
        "LastName": "Smith”
      },
      "url": "/services/data/vXX.X/sobjects/Contact",
      "referenceId": "refNewContact"
    },
    {
      "method": "POST",
      "body": {
        "name": "Easy Spaces"
      },
      "url": "/services/data/vXX.X/sobjects/Account/",
      "referenceId": "refNewAccount2"
    }
  ]
}

```

**Version 51.0 and Earlier**

In API version 51.0 and earlier, illegal characters in a reference ID cause all the subrequests that use that reference ID to fail. In this example, the response is:

```nolang
HTTP/1.1 200 OK
{
   "compositeResponse" : [
      {
         "body" : {
            "id" : "001R0000006hfeZIAQ",
            "success" : true,
            "errors" : [ ]
         },
         "httpHeaders" : {
            "Location" : "/services/data/v51.0/sobjects/Account/001R0000006hfeZIAQ"
         },
         "httpStatusCode" : 201,
         "referenceId" : "refNewAccount[1]"
      },
      {
         "body" : [
            {
               "errorCode" : "PROCESSING_HALTED",
               "message" : "Invalid reference specified. No value for refNewAccount[1].id found in refNewAccount.
            }
         ],
         "httpHeaders" : { },
         "httpStatusCode" : 400,
         "referenceId" : "refNewContact"
      },
      {
         "body" : {
            "id" : "001R0000006hfeeIAA",
            "success" : true,
            "errors" : [ ]
         },
         "httpHeaders" : {
            "Location" : "/services/data/v51.0/sobjects/Account/001R0000006hfeeIAA"
         },
         "httpStatusCode" : 201,
         "referenceId" : "refNewAccount2"
      }
   ]
}
```

The two accounts are created (even though the first account uses illegal characters in its reference ID). But the attempt to create a contact (using the reference ID containing illegal characters) fails.

**Responses for Version 51.0 and Earlier in Previous Releases**

The response shown above is that for the Summer ’21 release and later. In releases before Summer ’21, problematic reference IDs in the response were truncated if the IDs contained ‘(’ or ‘[’. So the response would have been:

```nolang
{
   "compositeResponse" : [
      {
         "body" : {
            "id" : "001R0000006hfeZIAQ",
            "success" : true,
            "errors" : [ ]
         },
         "httpHeaders" : {
            "Location" : "/services/data/v51.0/sobjects/Account/001R0000006hfeZIAQ"
         },
         "httpStatusCode" : 201,
         "referenceId" : "refNewAccount"
      },
     ...
}
```

Starting with the Summer ’21 release, problematic reference IDs are no longer truncated. This change makes it easier to match the parts of the response to the request.

**Version 52.0 and Later**

In API version 52.0 and later, any illegal characters in reference IDs cause the whole request to fail. The response to the example above is:

```nolang
HTTP/1.1 400 Bad Request
[
   {
      "message" : "Provided referenceId ('refNewAccount[1]') must start with a letter or a number, and it can contain only letters, numbers and underscores ('_').",
      "errorCode" : "JSON_PARSER_ERROR"
   }
]
```

**Summary**

![a summary of the error responses](https://developer.salesforce.com/media/api-rest/composite_illegal_characters.png)

## Behavior for References to Null Fields

The API’s behavior if there are references to null fields depends on the API version. (The pertinent API version is that used to make the composite request. That version isn’t necessarily the same as the API version specified in the `url` parameters in the subrequests.)

**note:** This behavior only applies to requests where the parent request uses an [sObject Rows](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve.md) resource (for example, `/services/data/vXX.X/sobjects/Contact/id`).

For example, consider this request. It locates an existing Contact and then uses `@{refContact.FirstName}` and `@{refContact.LastName}` to create a record.

```nolang
POST https://MyDomainName.my.salesforce.com/services/data/vXX.X/composite -H "Authorization: Bearer token"

   "compositeRequest" : [
      {
         "method" : "GET",
         "url" : "/services/data/v51.0/sobjects/Contact/003RO0000016kOuYAI?fields=FirstName,LastName",
         "referenceId" : "refContact"
      },
      {
         "method" : "POST",
         "url" : "/services/data/v51.0/sobjects/Contact",
         "referenceId" : "newContact",
         "body" : {
            "FirstName" : "@{refContact.FirstName}",
            "LastName" : "@{refContact.LastName}",
            "AccountId" : "001RO000001nGCdYAM"
         }
      }
   ]
}
```

What happens if the Contact’s first name is null (not set)?

**Responses for Version 51.0 and Earlier**

In API version 51.0 and earlier, the fact that the Contact’s FirstName field is null causes the dependent subrequest to fail.

```nolang
{
   "compositeResponse" : [
      {
         "body" : {
            "attributes" : {
               "type" : "Contact",
               "url" : "/services/data/v51.0/sobjects/Contact/003RO0000016kOuYAI"
            },
            "FirstName" : null,
            "LastName" : "Wong",
            "Id" : "003RO0000016kOuYAI"
         },
         "httpHeaders" : { },
         "httpStatusCode" : 200,
         "referenceId" : "refContact"
      },
      {
         "body" : [
            {
               "errorCode" : "PROCESSING_HALTED",
               "message" : "Invalid reference specified. No value for refContact.FirstName found in refContact.
              Provided referenceId ('refContact.FirstName') must start with a letter or a number,
              and it can contain only letters, numbers and underscores ('_')."
            }
         ],
         "httpHeaders" : { },
         "httpStatusCode" : 400,
         "referenceId" : "newContact"
      }
   ]
}
```

That example assumes that `allOrNone` is set to false. If it’s true, the whole composite request is rolled back. See [allOrNone Parameters in Composite and Collections Requests](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-allornone.md).

**Responses for Version 52.0 and Later**

In API version 52.0 and later, the request succeeds.

```nolang
{
   "compositeResponse" : [
      {
         "body" : {
            "attributes" : {
               "type" : "Contact",
               "url" : "/services/data/v51.0/sobjects/Contact/003RO0000016kOuYAI"
            },
            "FirstName" : null,
            "LastName" : "Wong",
            "Id" : "003RO0000016kOuYAI"
         },
         "httpHeaders" : { },
         "httpStatusCode" : 200,
         "referenceId" : "refContact"
      },
      {
         "body" : {
            "id" : "003RO0000016kRAYAY",
            "success" : true,
            "errors" : [ ]
         },
         "httpHeaders" : {
            "Location" : "/services/data/v51.0/sobjects/Contact/003RO0000016kRAYAY"
         },
         "httpStatusCode" : 201,
         "referenceId" : "newContact"
      }
   ]
}
```

## Behavior for References to Fields That Aren’t Specified in the Parent Request

In dependent subrequests, you must always only use fields that are explicitly selected in parent requests. If this practice isn’t followed, the API’s behavior depends on the API version. (The pertinent API version is that used to make the composite request. That version isn’t necessarily the same as the API version specified in the `url` parameters in the subrequests.)

For example, consider the following request. It attempts to:

1.  Locate a specific Contact.
2.  Use `@{refContact.records[0].AccountId}` to get that Contact’s Account ID.

However, the parent request doesn’t explicitly query for the `AccountId`.

```nolang
POST https://MyDomainName.my.salesforce.com/services/data/vXX.X/composite -H "Authorization: Bearer token"

{
   "compositeRequest" : [
      {
         "method" : "GET",
         "url" : "/services/data/v51.0/query?q=select Id, Account.Name from Contact where Id='003RO0000016kOuYAI'",
         "referenceId" : "refContact"
      },
      {
         "method" : "GET",
         "url" : "/services/data/v50.0/query?q=select Name from Account where Id = '@{refContact.records[0].AccountId}'",
         "referenceId" : "refAccount"
      }
   ]
}
```

**Responses for Version 51.0 and Earlier**

In API version 51.0 and earlier, there are _rare cases_ where such a request succeeds.

**note:** The fact that a request like this sometimes succeeds should never be relied upon. If you plan to use a field from a parent request’s result, you should always explicitly select that field in the parent request.

**Responses for Version 52.0 and Later**

In API version 52.0 and later, the request always fails:

```nolang
{
   "compositeResponse" : [
      {
         "body" : {
            "totalSize" : 1,
            "done" : true,
            "records" : [
               {
                  "attributes" : {
                     "type" : "Contact",
                     "url" : "/services/data/v51.0/sobjects/Contact/003RO0000016kOuYAI"
                  },
                  "Id" : "003RO0000016kOuYAI",
                  "Account" : {
                     "attributes" : {
                        "type" : "Account",
                        "url" : "/services/data/v51.0/sobjects/Account/001RO000001nGbUYAU"
                     },
                     "Name" : "City Medical Center"
                  }
               }
            ]
         },
         "httpHeaders" : { },
         "httpStatusCode" : 200,
         "referenceId" : "refContact"
      },
      {
         "body" : [
            {
               "errorCode" : "PROCESSING_HALTED",
               "message" : "Invalid reference specified. No value for refContact.records[0].AccountId found in refContact.
               Provided referenceId ('refContact.records[0].AccountId') must start with a letter or a number, and it can contain
               only letters, numbers and underscores ('_')."
            }
         ],
         "httpHeaders" : { },
         "httpStatusCode" : 400,
         "referenceId" : "refAccount"
      }
   ]
}
```

To make such a request work, you must explicitly obtain the `AccountId` in the parent request:

```nolang
{
   "compositeRequest" : [
      {
         "method" : "GET",
         "url" : "/services/data/v51.0/query?q=select Id, Account.Name, AccountId from Contact where Id='003RO0000016kOuYAI'",
         "referenceId" : "refContact"
      },
      {
         "method" : "GET",
         "url" : "/services/data/v50.0/query?q=select Name from Account where Id = '@{refContact.records[0].AccountId}'",
         "referenceId" : "refAccount"
      }
   ]
}
```
