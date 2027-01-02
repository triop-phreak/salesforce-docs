---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b61c052f908a8e8016c646a775ecdb38b8dd1fb813a35a42097fbe247a7d29
title: GET /contacts/v1/customObject/{id}/isUsedInContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getCustomObject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/getCustomObject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba7e6d60488925c81da30f081c120bd59cb3475c4357ee209f5d9c30ab04f3fa
products:
  - Marketing Cloud Engagement
---
# GET /contacts/v1/customObject/{id}/isUsedInContacts

## Overview

Retrieves information about whether the contact model for an account uses the custom object.

### URL Parameters



| Name   | Type |              | Description                           |
| ------ | ---- | ------------ | ------------------------------------- |
| **id** | guid | **Required** | ID of the custom object as GUID value |

### Responses

| Status  | Name                    | Type    | Description                                              |
| ------- | ----------------------- | ------- | -------------------------------------------------------- |
| **200** | &nbsp;                  | &nbsp;  | **A validation response**                                |
| &nbsp;  | isUsedByContacts        | boolean | Indicates whether a contact model uses the custom object |
| &nbsp;  | requestServiceMessageID | guid    | Service message ID for the request                       |
| &nbsp;  | resultMessages          | array   | Array of returned messages regarding custom objects      |
| &nbsp;  | serviceMessageID        | guid    | Service message ID for the response                      |

## Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /contacts/v1/customObject/unique-UUID-from-SFMC/isUsedInContacts
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
    "isUsedByContacts": true
    "requestServiceMessageID": "unique-GUID-from-SFMC"
    "resultMessages": [0]
    "serviceMessageID": "unique-GUID-from-SFMC"
}
```
