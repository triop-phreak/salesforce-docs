---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc9c98bc77833c722b6583295120760748744ecba569e0da6c189e14dfafce40
title: Mobile Push - Send Definitions (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-push-send-definitions-connect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-send-definitions-connect
source_site: developer.salesforce.com
content_type: documentation
content_hash: 644dee4df4d0cd0244b65b1aa7074733ec3a9b9d3bcab72868a4dcc6b1c511c4
products:
  - Marketing Cloud Next
---
Mobile Push - Send Definitions (Connect API)

# Mobile Push - Send Definitions (Connect API)

Create send definitions for mobile push notifications. A send definition stores the settings that stay the same from one send to the next: the sender, the content, and the tracking settings. Creating a send definition doesn't send a message.

After you create the send definition, pass its ID in the `sendDefinitionId` query parameter when you send with [Mobile Push - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send?meta=sendPush).

Create send definitions on your org's My Domain host. Send messages through the Salesforce API gateway at `api.salesforce.com`.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create a Push send definition | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-send-definitions-connect?meta=createPushSendDefinition) | /services/data/{apiVersion}/connect/e360/push/sendDefinition |

### Before You Begin

*   A Salesforce access token whose user can create send definitions. With the client credentials flow, that's the Run As user on the External Client App.
*   The sender: the mobile app's Application Identifier.
*   The content key of the published CMS content, if you're linking content. The content must be `sfdc_cms__pushNotification` content.

### Send Definition IDs

Push send definition IDs start with `539`.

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

### POST Create a push notification send definition

`POST /services/data/{apiVersion}/connect/e360/push/sendDefinition`

Operation ID: `createPushSendDefinition`. Tags: Push Send Definitions.

Creates a send definition for mobile push notifications. Use the ID in the response as the `sendDefinitionId` when you send push notifications with Direct Send API.

#### Parameters

*   `apiVersion` (path, string, required) The API version number. For example, `v68.0`.  
    Default: `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `PushSendDefinitionInput`.

_Example_

```
{
  "name": "order-update-push@1.0.0",
  "dataSpaceName": "default",
  "mobileAppId": "com.example.ntoapp",
  "managedContentKey": "MCIJ5KLMNOPQRSTUVWXYZABCDEFG",
  "categoryName": "Order Actions",
  "clickTrackingEnabled": true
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
    | `managedContentKey must identify sfdc_cms__pushNotification content.` | The content is for a different channel. |
    | `mobileAppId is required.` | `mobileAppId` is missing. |
    | `mobileAppId does not identify a usable mobile application.` | The mobile app is unknown or unavailable. |
    | `categoryName is required when managed content is not a Basic notification.` | The content isn't a Basic notification, so it needs a button set. |
    | `categoryName does not identify a category on the selected mobile application.` | The button-set label isn't configured on the app. |
    
    Media type: `application/json`. Schema: `array of Error`.
    
    Array of `Error`.
    
    _Example_
    
    ```
    [
      {
        "message": "mobileAppId is required."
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

### PushSendDefinitionInput

*   `name` (_string_, required) The name of the send definition, such as `order-update-push@1.0.0`.
*   `description` (_string_) A description of the send definition. The maximum length is 4,000 characters. The description is accepted but not stored.  
    Maximum length: 4000.
*   `dataSpaceName` (_string_) The developer name of the data space that holds the recipients' consent records. If you omit this field, the default data space is used.
*   `managedContentKey` (_string_) The content key (`ContentKey`) of the published CMS content to send. The content must be `sfdc_cms__pushNotification` content.
*   `campaignId` (_string_) The ID of the Salesforce campaign to associate with the send definition.
*   `mobileAppId` (_string_, required) The mobile app's Application Identifier.
*   `categoryName` (_string_) The label of a button set that's configured on the mobile app. Required if the content isn't a Basic notification, such as a Carousel notification.
*   `clickTrackingEnabled` (_boolean_) Indicates whether notification clicks are tracked.

### Error

*   `message` (_string_) A message that describes the error.
*   `errorCode` (_string_) The error code.

### SendDefinitionOutput

*   `sendDefinitionId` (_string_) The ID of the send definition. Pass this ID in the `sendDefinitionId` query parameter when you send messages.