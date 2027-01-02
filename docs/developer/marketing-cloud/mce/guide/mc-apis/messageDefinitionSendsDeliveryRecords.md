---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c37124265447d0c7e35cff14e9b6370af2e17203175a1ff2265ad9b8a2b2bff
title: GET /messaging/v1/messageDefinitionSends/key:{key}/deliveryRecords
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageDefinitionSendsDeliveryRecords.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_messaging/messageDefinitionSendsDeliveryRecords.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beae2cdca7ab9c60e718041c9993b3295760b8b4e4752f574ed3adea740db408
products:
  - Marketing Cloud Engagement
---
# GET /messaging/v1/messageDefinitionSends/key:{key}/deliveryRecords

## Overview

Gets the delivery details of an email sent using the MessageDefinitionSends.

### URL Parameters



| Name              | Type   | Description                                                                                                                                             |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ObjectID`        | String | Required. The ID of the entry event send definition, included in URL as an ID. Either this property or the external key is required.                    |
| `key`             | String | Required. External key of the entry event send definition. Either this property or the `ObjectID` is required.                                          |
| `RecipientSendId` | String | Required. The `RecipientSendId` value returned from the `/messageDefinitionSends` send service, which is the unique identifier for a single email send. |

### Usage

**Example Request Using Send ID**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /messaging/v1/messageDefinitionSends/dfa5ab87-1b0f-e211-b71b-9c8e9920e9fc/deliveryRecords/a7038ea5-51b7-4574-ac22-183654378dd2
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Request Using Send ID**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /messaging/v1/messageDefinitionSends/key:external_key/deliveryRecords/a7038ea5-51b7-4574-ac22-183654378dd2
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
HTTP/1.1 200 OK
{
    "deliveryTime": "2014-09-18T07:38:34.943",
    "id": "bd52a488-2f5c-de11-92ee-001cc494ae9e",
    "messageId": "a7038ea5-51b7-4574-ac22-183654378dd2",
    "status": "Sent",
    "to": {
        "address": "example@example.com",
        "id": 195711367,
        "key": "example@example.com"
    }
}
```

**Example Queued Response**

```js
HTTP/1.1 200 OK
{
   "id": "bd52a488-2f5c-de11-92ee-001cc494ae9e",
   "messageId": "ea0ebbe0-59fa-4f4d-a0fb-eda2fbda1052"</span>,
   "status": "Queued"
}
```

**Example Error Response**

```js
HTTP/1.1 200 OK
{
   "id": "bd52a488-2f5c-de11-92ee-001cc494ae9e",
   "messageId": "d74f4d52-e5d9-42ef-9999-8d24a68be89b",
   "status": "Error",
   "to":    {
        "address": "",
        "id": 0,
        "key": ""
   },
   "messageErrors": [{"messageErrorStatus": "The subscriber was excluded by List Detective."}]
}
```
