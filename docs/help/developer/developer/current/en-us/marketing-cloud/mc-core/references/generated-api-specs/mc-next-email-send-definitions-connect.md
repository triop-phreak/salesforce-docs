---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3aa5e910bb300006725c750a07782a4d3476320a327210665b537154746ae4
title: Email - Send Definitions (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-email-send-definitions-connect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-send-definitions-connect
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3877b72715d2cec511014551e3eee3ec2189d9d621d12f5442829c62d0a33a4f
products:
  - Marketing Cloud Next
---
Email - Send Definitions (Connect API)

# Email - Send Definitions (Connect API)

Create send definitions for email. A send definition stores the settings that stay the same from one send to the next: the sender, the content, and the message purpose and communication subscription. Creating a send definition doesn't send a message.

After you create the send definition, pass its ID in the `sendDefinitionId` query parameter when you send with [Email - Preview and Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=sendEmail).

Create send definitions on your org's My Domain host. Send messages through the Salesforce API gateway at `api.salesforce.com`.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create an email send definition | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-send-definitions-connect?meta=createEmailSendDefinition) | /services/data/{apiVersion}/connect/e360/email/sendDefinition |

### Before You Begin

*   A Salesforce access token whose user can create send definitions. With the client credentials flow, that's the Run As user on the External Client App.
*   The sender: an authorized `fromAddress`.
*   The content key of the published CMS content, if you're linking content. The content must be `sfdc_cms__email` content.

### Send Definition IDs

Email send definition IDs start with `0XB`.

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

### POST Create an email send definition

`POST /services/data/{apiVersion}/connect/e360/email/sendDefinition`

Operation ID: `createEmailSendDefinition`. Tags: Email Send Definitions.

Creates a send definition for transactional email. Use the ID in the response as the `sendDefinitionId` when you send email with Direct Send API.

#### Parameters

*   `apiVersion` (path, string, required) The API version number. For example, `v68.0`.  
    Default: `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `EmailSendDefinitionInput`.

_Example_

```
{
  "name": "order-confirmation-email@1.0.0",
  "description": "Order confirmation email for Northern Trail Outfitters.",
  "dataSpaceName": "default",
  "managedContentKey": "MCAB1CDEFGHIJKLMNOPQRSTUVWXY",
  "fromAddress": "orders@example.com",
  "fromName": "Northern Trail Outfitters",
  "replyToAddress": "support@example.com",
  "replyToName": "NTO Support",
  "communicationSubscription": "Order Updates",
  "openTrackingEnabled": false,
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
    | `managedContentKey must identify sfdc_cms__email content.` | The content is for a different channel. |
    | `fromAddress is required.` | `fromAddress` is missing. |
    | `fromAddress must use an authorized email domain.` | The sender domain isn't authorized for email sending in your org. |
    | `duplicate value found: Name duplicates value on record` | A send definition with this name already exists. |
    | `insufficient access rights on object id` | The user can't create email send definitions. |
    | `messagePurpose is required when managedContentKey is absent.` | The request has no content and no purpose. |
    | `messagePurpose must be PROMOTIONAL or TRANSACTIONAL.` | The purpose value isn't supported. |
    | `messagePurpose conflicts with managed content.` | The request purpose doesn't match the content's purpose. |
    | `communicationSubscription is required for transactional content.` | A transactional send definition has no subscription name. |
    | `The Marketing Communication Subscription is unavailable.` | No subscription name was passed, and the default `Marketing` subscription isn't configured. |
    | `You don't have access to this communication subscription. Please select a subscription from your Business Unit or a Global subscription.` | The subscription belongs to another business unit. |
    
    Media type: `application/json`. Schema: `array of Error`.
    
    Array of `Error`.
    
    _Example_
    
    ```
    [
      {
        "message": "fromAddress is required."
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
    
*   **2XX** Successful response - The send definition was created. The response contains the `sendDefinitionId`. Email send definition IDs start with `0XB`.
    
    Media type: `application/json`. Schema: `SendDefinitionOutput`.
    
    _Example_
    
    ```
    {
      "sendDefinitionId": "0XBWs000000ugHVOAY"
    }
    ```
    

## Schemas

### EmailSendDefinitionInput

*   `name` (_string_, required) The name of the send definition, such as `order-update-email@1.0.0`. The name must be unique.
*   `description` (_string_) A description of the send definition. The maximum length is 4,000 characters.  
    Maximum length: 4000.
*   `dataSpaceName` (_string_) The developer name of the data space that holds the recipients' consent records. If you omit this field, the default data space is used.
*   `managedContentKey` (_string_) The content key (`ContentKey`) of the published CMS content to send. The content must be `sfdc_cms__email` content.
*   `campaignId` (_string_) The ID of the Salesforce campaign to associate with the send definition.
*   `messagePurpose` (_string_) The purpose of the message. Required if you don't specify `managedContentKey`, or if the content has no purpose. If the content has a purpose, this value must match it.  
    Allowed values: `PROMOTIONAL`, `TRANSACTIONAL`.
*   `communicationSubscription` (_string_) The name of the communication subscription that the recipient opted in to. Whether this field is required depends on your org's consent settings and the message purpose.
*   `fromAddress` (_string (email)_, required) The sender email address. The address must use a valid authenticated domain. See [Set Up and Authenticate a Sending Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm&type=5) in Salesforce Help.
*   `fromName` (_string_) The sender name that recipients see.
*   `replyToAddress` (_string (email)_) The email address that receives replies.
*   `replyToName` (_string_) The name for the reply-to address.
*   `openTrackingEnabled` (_boolean_) Indicates whether email opens are tracked with a tracking pixel.
*   `clickTrackingEnabled` (_boolean_) Indicates whether link clicks are tracked.

### Error

*   `message` (_string_) A message that describes the error.
*   `errorCode` (_string_) The error code.

### SendDefinitionOutput

*   `sendDefinitionId` (_string_) The ID of the send definition. Pass this ID in the `sendDefinitionId` query parameter when you send messages.