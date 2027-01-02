---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 233cb6200722a4a1d30137ded13793ca554873a23e667e5b9625aff66e226a58
title: POST /contacts/v1/contacts/preferences/search?ReferenceType={ReferenceType}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/searchContactPreferencesByReferenceType.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/searchContactPreferencesByReferenceType.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5629bff7b2551ff4a342bb07c82e43cc46acd87f0ff8684a8f4a27845a40cfd3
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/contacts/preferences/search?ReferenceType={ReferenceType}

## Overview

Searches for consent management information in contact records by reference type. For best performance, use batches of contact ID values whenever possible.

### URL Parameters



| Name              | Type    |              | Description                                    |
| ----------------- | ------- | ------------ | ---------------------------------------------- |
| **ReferenceType** | integer | **Required** | For contact key, use 1. For contact ID, use 2. |

### JSON Parameters



| Name      | Type  |              | Description                                     |
| --------- | ----- | ------------ | ----------------------------------------------- |
| **items** | array | **Required** | Array of contact IDs or contact keys to search. |

### Responses

| Status  | Name                      | Type    | Description                                                                                                    |
| ------- | ------------------------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;                    | &nbsp;  | **Searched contact preferences by reference type.**                                                            |
| &nbsp;  | items                     | array   | Array of contact IDs and other properties to add.                                                              |
| &nbsp;  | items.contactID           | long    | Unique ID for the contact.                                                                                     |
| &nbsp;  | items.hasOptedOutTracking | boolean | Indicates whether a contact opted out of tracking information.                                                 |
| &nbsp;  | rowsAffected              | integer | Number of rows returned.                                                                                       |
| &nbsp;  | requestServiceMessageID   | guid    | Service message ID for the request.                                                                            |
| &nbsp;  | responseDateTime          | integer | Date and time of the retry response in UTC.                                                                    |
| &nbsp;  | resultMessages            | array   | Array of messages about the request. Includes details, such as resulttype and resultcode, about a bad request. |
| &nbsp;  | serviceMessageID          | guid    | Service message ID for the response.                                                                           |

## Usage

This action requires these permissions.

- Assets, Upload
- Assets, Publish

### Required Scope

- Documents and Images, Read and Write
- Saved Content, Read and Write

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /contacts/v1/contacts/preferences/search?ReferenceType=2
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
  "items": [
    12345
  ]
}
```

### Example Response

```js
HTTP/1.1 200 OK
{
   "items":[
      {
         "contactID":12345,
         "hasOptedOutTracking":false
      }
   ],
   "rowsAffected":1,
   "requestServiceMessageID":"d613f535-eea8-435e-a59c-59ec6ab4bebd",
   "responseDateTime":"2019-01-23T15:04:14.7305707-06:00",
   "resultMessages":[

   ],
   "serviceMessageID":"29029de0-abe4-4216-985d-4a8d78883dfa"
}
```
