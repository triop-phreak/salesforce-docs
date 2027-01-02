---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 450f876ed0a377e258a2d18966c0c7d88a880f435b45a935a8086735e6a57cd5
title: POST /interaction/v1/interactions/contactexit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/contactExitRequest.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/contactExitRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a38d191e70b753626f2de859298d6242d6da5b39e7ca8112588530c28113f19e
products:
  - Marketing Cloud Engagement
---
# POST /interaction/v1/interactions/contactexit

## Overview

Removes up to 50 contacts from a journey or from one or more versions of a journey.

### JSON Parameters



| Name              | Type   |              | Description                                                                                                     |
| ----------------- | ------ | ------------ | --------------------------------------------------------------------------------------------------------------- |
| **ContactKey**    | string | **Required** | ID that uniquely identifies a subscriber or contact. Include a single contact or an array of up to 50 contacts. |
| **DefinitionKey** | string | **Required** | Customer Key that uniquely identifies the journey. This key is the same for all versions of the journey.        |
| **Versions**      | array  |              | One or more versions of a journey from which to remove a contact.                                               |

### Responses

| Status  | Name           | Type   | Description                                                                      |
| ------- | -------------- | ------ | -------------------------------------------------------------------------------- |
| **202** | &nbsp;         | &nbsp; | \*\*\*\*                                                                         |
| &nbsp;  | errors         | array  | List of errors for request to remove a contact from a journey                    |
| &nbsp;  | contactKey     | string | Contact that needs to be removed from a journey                                  |
| &nbsp;  | definitionKey  | string | Definition key of the journey                                                    |
| &nbsp;  | status         | array  | Array of statuses of the contact in a given journey                              |
| &nbsp;  | status.version | string | Version number of the journey                                                    |
| &nbsp;  | status.message | string | Status of the request to remove a contact from a specific version of the journey |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /interaction/v1/interactions/contactexit
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

[
    {
        "ContactKey": "CONTACTKEY 1",
        "DefinitionKey": "DEFINITIONKEY"
    },
    {
        "ContactKey": "CONTACTKEY 2",
        "DefinitionKey": "INVALID DEFINITIONKEY",
        "Versions" :[1,2]
    }
]
```

### Response: No Errors

```js
HTTP/1.1 202 Accepted
{
    "errors": []
}
```

### Response: Duplicate Request to Exit Contact

```js
HTTP/1.1 202
{
    "errors": [
        {
            "contactKey": "CONTACTKEY 1",
            "definitionKey": "DEFINITIONKEY",
            "status": [
                {
                    "version": 1,
                    "message": "Exit request Ignored - Duplicate Request"
                }
            ]
        }
    ]
}
```

### Response: Invalid definitionKey

```js
HTTP/1.1 202
{
    "errors": [
        {
            "contactKey": "CONTACTKEY 1",
            "definitionKey": "<Invalid definitionKey>",
            "status": [
                {
                    "version": 0,
                    "message": "Exit request Ignored - Invalid Interaction"
                }
            ]
        }
    ]
}
```

### Response: Runtime Error

```js
HTTP/1.1 400
{
    "message": "{{{ERROR_OPEN_SUPPORT_CASE}}}",
    "errorcode": 30000,
    "documentation": ""
}
```

### Response: Empty or Incorrect Authorization Token

```js
HTTP/1.1 401
{
    "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
    "errorcode": 0,
    "message": "Not Authorized"
}
```
