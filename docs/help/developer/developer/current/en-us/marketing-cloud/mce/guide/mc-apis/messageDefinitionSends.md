---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 151c35d1c6d65c2c490ea1c9cc9fa370a9f523cc6aa668c89ac6fc748eff5287
title: POST /messaging/v1/messageDefinitionSends/{triggeredSendDefinitionId}/send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageDefinitionSends.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_messaging/messageDefinitionSends.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16795f4b456a98595ce8eb47f138d4f8e5ff851f8ecb0ac7e994eb2168b1bbc5
products:
  - Marketing Cloud Engagement
---
# POST /messaging/v1/messageDefinitionSends/{triggeredSendDefinitionId}/send

## Overview

Sends transactional email using Marketing Cloud's triggered send functionality. In order to use this service, configure a triggered send definition in Email Studio. This documentation applies only to triggered sends that are managed in Email Studio. To use the transactional messaging REST API, review [Transactional Messaging API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_messaging/transactional-messaging-api.md).

### URL Parameters



| Name         | Type   |              | Description                                                                                                                                              |
| ------------ | ------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ObjectID** | GUID   | **Required** | ID of the entry event send definition that comes from the response when creating a TriggeredSendDefinition. Either this or the external key is required. |
| **key**      | string | **Required** | External key of the entry event send definition. Either this or the ObjectID is required.                                                                |

### JSON Parameters



| Name                                          | Type   |              | Description                                                                                                                 |
| --------------------------------------------- | ------ | ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **From**                                      | object |              | Object containing email address and name of sender.                                                                         |
| **From.Address**                              | string |              | Email address that will show as the sender.                                                                                 |
| **From.Name**                                 | string |              | Name of the sender.                                                                                                         |
| **To**                                        | object | **Required** | Object requiring email address and optional subscriber parameters passed in at send time.                                   |
| **To.Address**                                | string | **Required** | Email address of the message recipient.                                                                                     |
| **To.SubscriberKey**                          | string | **Required** | Unique identifier defined for the message recipient.                                                                        |
| **To.ContactAttributes**                      | object |              | The profile attributes setup determines the attributes that can be passed in.                                               |
| **To.ContactAttributes.SubscriberAttributes** | object |              | Name and value pairs for subscriber attributes defined for the message.                                                     |
| **Options**                                   | object |              | Object used to specify asynchronous or synchronous. If not specified, defaults to asynchronous.                             |
| **Options.RequestType**                       | string |              | Valid values ASYNC and SYNC. Default value when not defined is ASYNC. Determines if the request is processed asychronously. |

### Usage

**Example Asynchronous Request Using Send ID**

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /messaging/v1/messageDefinitionSends/dfa5ab87-1b0f-e211-b71b-9c8e9920e9fc/send
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "From": {
        "Address": "code@exacttarget.com",
        "Name": "Code@"
    },
    "To": {
        "Address": "example@example.com",
        "SubscriberKey": "example@example.com",
        "ContactAttributes": {
            "SubscriberAttributes": {
                "Region": "West",
                "City": "Indianapolis",
                "State": "IN"
            }
        }
    },
    "Options": {
        "RequestType": "ASYNC"
    }
}
```

**Example Asynchronous Request Using Customer Key**

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /messaging/v1/messageDefinitionSends/key:external_key/send
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "From": {
        "Address": "code@exacttarget.com",
        "Name": "Code@"
    },
    "To": {
        "Address": "example@example.com",
        "SubscriberKey": "example@example.com",
        "ContactAttributes": {
            "SubscriberAttributes": {
                "Region": "West",
                "City": "Indianapolis",
                "State": "IN"
            }
        }
    },
    "Options": {
        "RequestType": "ASYNC"
    }
}
```

**Example Synchronous Request Using Send ID**

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /messaging/v1/messageDefinitionSends/dfa5ab87-1b0f-e211-b71b-9c8e9920e9fc/send
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "From": {
        "Address": "code@exacttarget.com",
        "Name": "Code@"
    },
    "To": {
        "Address": "example@example.com",
        "SubscriberKey": "example@example.com",
        "ContactAttributes": {
            "SubscriberAttributes": {
                "Region": "West",
                "City": "Indianapolis",
                "State": "IN"
            }
        }
    },
    "Options": {
        "RequestType": "SYNC"
    }
}
```

**Example Synchronous Request Using Customer Key**

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /messaging/v1/messageDefinitionSends/key:cust_key/send
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "From": {
        "Address": "code@exacttarget.com",
        "Name": "Code@"
    },
    "To": {
        "Address": "example@example.com",
        "SubscriberKey": "example@example.com",
        "ContactAttributes": {
            "SubscriberAttributes": {
                "Region": "West",
                "City": "Indianapolis",
                "State": "IN"
            }
        }
    },
    "Options": {
        "RequestType": "SYNC"
    }
}
```

**Example Response (Asynchronous)**

Queued status for an asynchronous request means that the request is accepted for processing. Refer to [Get Email Delivery Details](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_messaging/messageDefinitionSendsDeliveryRecords.md) for the final message request status.

```
HTTP/1.1 202 Accepted
{
   "requestId": "e2ddb203-ea53-4843-b2d4-9f8c0c862913",
   "responses": [   {
      "recipientSendId": "e2ddb203-ea53-4843-b2d4-9f8c0c862913",
      "hasErrors": false,
      "messages": ["Queued"]
   }]
}
```

**Error Response (Synchronous)**

```
HTTP/1.1 202 Accepted
{
   "requestId": "21977680-17e1-469d-9162-bd3f20149cbb",
   "responses": [   {
   "recipientSendId": "21977680-17e1-469d-9162-bd3f20149cbb",
      "hasErrors": true,
      "messageErrors": [      {
         "messageErrorCode": 180008,
         "messageErrorStatus": "Unable to queue Triggered Send request. There are no valid subscribers."
      }]
   }]
}
```

**Error Response**

```
HTTP/1.1 202 Accepted
{
    "recipientSendId": "",
    "hasErrors": true,
    "messages": ["InvalidOrMissingToAddress"]
}
```
