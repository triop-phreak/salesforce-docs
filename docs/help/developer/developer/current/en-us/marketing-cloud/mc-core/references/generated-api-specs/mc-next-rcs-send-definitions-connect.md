---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4efc3d221bf93e082ef27f5b457382f56164f3c91026bc448112764f1924e04
title: RCS - Send Definitions (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-rcs-send-definitions-connect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-send-definitions-connect
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fe3e593053c5bbf4cd19e23000cfa8af26cecb2a694989de77aedad1b912fe1
products:
  - Marketing Cloud Next
---
RCS - Send Definitions (Connect API)

# RCS - Send Definitions (Connect API)

Create send definitions for Rich Communication Services (RCS) messages. A send definition stores the settings that stay the same from one send to the next: the sender, the content, and the message purpose and communication subscription. Creating a send definition doesn't send a message.

After you create the send definition, pass its ID in the `sendDefinitionId` query parameter when you send with [RCS - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-direct-send?meta=sendRcs).

Create send definitions on your org's My Domain host. Send messages through the Salesforce API gateway at `api.salesforce.com`.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create an RCS send definition | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-send-definitions-connect?meta=createRcsSendDefinition) | /services/data/{apiVersion}/connect/e360/rcs/sendDefinition |

### Before You Begin

*   A Salesforce access token whose user can create send definitions. With the client credentials flow, that's the Run As user on the External Client App.
*   The sender: the record ID of an active RCS Messaging Channel.
*   The content key of the published CMS content, if you're linking content. The content must be `sfdc_cms__rcs` content.
*   The name of the communication subscription. RCS send definitions require one.

### Send Definition IDs

RCS send definition IDs start with `539`.

### Rules for All Channels

Some send definition rules are the same for every channel: how message purpose and communication subscriptions work, how data spaces relate to business units, which identifier to pass in each field, and how to name send definitions. For more information, see [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.html#send-definitions).

### Errors

When a request fails, the response body is an array of error objects. Each object contains a `message` that describes the error.

**Version:** 1.0.0

Contact: Salesforce Marketing Cloud, https://developer.salesforce.com

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Operations

### POST Create an RCS send definition

`POST /services/data/{apiVersion}/connect/e360/rcs/sendDefinition`

Operation ID: `createRcsSendDefinition`. Tags: RCS Send Definitions.

Creates a send definition for Rich Communication Services (RCS) messages. Use the ID in the response as the `sendDefinitionId` when you send RCS messages with Direct Send API.

#### Parameters

*   `apiVersion` (path, string, required) The API version number. For example, `v68.0`.  
    Default: `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `RcsSendDefinitionInput`.

_Example_

```
{
  "name": "order-update-rcs@1.0.0",
  "dataSpaceName": "default",
  "senderId": "0MjXX0000000003AAA",
  "managedContentKey": "MCGH4IJKLMNOPQRSTUVWXYZABCDE",
  "messagePurpose": "TRANSACTIONAL",
  "communicationSubscription": "Appointment Reminders",
  "messageSendTiming": "Anytime"
}
```

#### Responses

*   **400**
    
    Bad Request - The request failed validation. The response is an array of error objects. These are the common messages and their causes.
    
    | Message | Cause |
    | --- | --- |
    | `Request body is required.` | The request has no JSON body. |
    | `name is required.` | `name` is blank. |
    | `description cannot exceed 4000 characters.` | `description` is longer than 4,000 characters. |
    | `Unrecognized field "<fieldName>"` | The body contains a field that this channel doesn't accept. |
    | `managedContentKey does not identify usable managed content.` | The content key doesn't match published content. |
    | `managedContentKey must identify sfdc_cms__rcs content.` | The content is for a different channel. |
    | `senderId is required.` | `senderId` is missing. |
    | `sender is not an active Messaging Channel.` | The Messaging Channel is inactive. |
    | `sender must be a RCS Messaging Channel.` | The Messaging Channel is for a different channel. |
    | `sender does not identify a usable Messaging Channel.` | The Messaging Channel ID is unknown or unavailable. |
    | `messagePurpose is required when managedContentKey is absent.` | The request has no content and no purpose. |
    | `messagePurpose must be PROMOTIONAL or TRANSACTIONAL.` | The purpose value isn't supported. |
    | `messagePurpose conflicts with managed content.` | The request purpose doesn't match the content's purpose. |
    | `communicationSubscription is required for transactional content.` | A transactional send definition has no subscription name. |
    | `The Marketing Communication Subscription is unavailable.` | No subscription name was passed, and the default `Marketing` subscription isn't configured. |
    | `You don't have access to this communication subscription. Please select a subscription from your Business Unit or a Global subscription.` | The subscription belongs to another business unit. |
    | `messageSendTiming must be Anytime, NotDuringActiveSession, or NotDuringOpenSession.` | The timing value isn't supported. |
    
    Media type: `application/json`. Schema: `array of Error`.
    
    Array of `Error`.
    
    _Example_
    
    ```
    [
      {
        "message": "senderId is required."
      }
    ]
    ```
    
*   **401** Unauthorized - The access token is missing or expired. Request a new token and retry.
    
    Media type: `application/json`. Schema: `array of Error`.
    
    Array of `Error`.
    
    _Example_
    
    ```
    [
      {
        "message": "Session expired or invalid",
        "errorCode": "INVALID_SESSION_ID"
      }
    ]
    ```
    
*   **2XX** Successful response - The send definition was created. The response contains the `sendDefinitionId`. The ID starts with `539`.
    
    Media type: `application/json`. Schema: `SendDefinitionOutput`.
    
    _Example_
    
    ```
    {
      "sendDefinitionId": "539000000000000AAA"
    }
    ```
    

## Schemas

### RcsSendDefinitionInput

*   `name` (_string_, required) The name of the send definition, such as `order-update-rcs@1.0.0`.
*   `description` (_string_) A description of the send definition. The maximum length is 4,000 characters. The description is accepted but not stored.  
    Maximum length: 4000.
*   `dataSpaceName` (_string_) The developer name of the data space that holds the recipients' consent records. If you omit this field, the default data space is used.
*   `managedContentKey` (_string_) The content key (`ContentKey`) of the published CMS content to send. The content must be `sfdc_cms__rcs` content.
*   `campaignId` (_string_) The ID of the Salesforce campaign to associate with the send definition.
*   `senderId` (_string_, required) The record ID of the active RCS Messaging Channel to send from.
*   `messagePurpose` (_string_) The purpose of the message. Required if you don't specify `managedContentKey`, or if the content has no purpose. If the content has a purpose, this value must match it.  
    Allowed values: `PROMOTIONAL`, `TRANSACTIONAL`.
*   `communicationSubscription` (_string_, required) The name of the communication subscription that the recipient opted in to. RCS send definitions require a communication subscription.
*   `messageSendTiming` (_string_) Controls when messages are sent relative to an active or open messaging session with the recipient.  
    Allowed values: `Anytime`, `NotDuringActiveSession`, `NotDuringOpenSession`.

### Error

*   `message` (_string_) A message that describes the error.
*   `errorCode` (_string_) The error code.

### SendDefinitionOutput

*   `sendDefinitionId` (_string_) The ID of the send definition. Pass this ID in the `sendDefinitionId` query parameter when you send messages.