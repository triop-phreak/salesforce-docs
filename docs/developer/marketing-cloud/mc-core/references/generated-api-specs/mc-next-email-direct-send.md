---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f853e98f5f699b2f09dfd73d951a09b1ed79749abb557eb63552c5999e6f743
title: Email - Preview and Send (Direct Send API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-email-direct-send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send
source_site: developer.salesforce.com
content_type: documentation
content_hash: 966e7cd0ea13c24d82795bd221446c2e0cd446e1d8023a178292c7174d70c499
products:
  - Marketing Cloud Next
---
Email - Preview and Send (Direct Send API)

# Email - Preview and Send (Direct Send API)

Use Direct Send API to send transactional emails. Each request references an email send definition that you create with the [Email - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-send-definitions-connect?meta=createEmailSendDefinition). All operations require authentication with a Bearer token that has the `sfap_api` scope.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Send an email to a recipient | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=sendEmail) | /messaging/email/v1 |
| Send an email to multiple recipients | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=sendBulkEmail) | /messaging/email/v1/bulk |
| Preview a rendered email | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=previewEmail) | /messaging/email/v1/preview |

### Personalization

Pass the personalization values that the published content expects in `attributes`.

*   For content variables, put values under `attributes.$content`. The property names, casing, and types must match the content's schema.
*   For free-form variables in the content, such as `$firstName`, pass the value directly under `attributes`, such as `"attributes": {"firstName": "Alice"}`.
*   For Apex-backed content, use the expression key that its data provider configures, such as `"attributes": {"WelcomeEmailInput": {"firstName": "Alice"}}`.

### Response Status

A `200` response means that the request was processed. Check the recipient's `status` to find out whether the email was accepted for delivery. Acceptance doesn't confirm delivery.

Malformed requests and requests that are missing required recipient fields return `400` before anything is sent. When the response contains recipient results, check the `status` of each result.

### Retries and Idempotency

Use `messageId` and `requestId` to make retries safe. Generate unique values, such as UUIDs, before the first attempt. Reuse the same values when you retry the same send, and don't reuse them for a new email. The deduplication window depends on the channel, so a retry can still produce a second email.

Retry `429` and `503` responses with exponential backoff and jitter. Limit the number of attempts. For a bulk `200` response, don't resend the whole batch. Resend only the failed recipients that you want to retry.

Base error handling on the HTTP status code, not the `message` text, which is general and can change.

### Limits

A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer.

**Version:** 1.0.0

Contact: Salesforce Marketing Cloud, https://developer.salesforce.com

## Servers

*   `https://api.salesforce.com/automation/actions360` Production server
*   `https://test.api.salesforce.com/automation/actions360` Test server

Default security: bearerAuth.

## Security

*   `bearerAuth` (http) A Salesforce access token that has the `sfap_api` scope. Pass it in the `Authorization` header as `Bearer {token}`.
    *   HTTP scheme: bearer

## Operations

### POST Send an email to a single recipient

`POST /messaging/email/v1`

Operation ID: `sendEmail`. Tags: Messaging - Email.

Renders and sends an email to a single recipient using the specified send definition.

#### Parameters

*   `sendDefinitionId` (query, string, required) The unique ID of the send definition.  
    Pattern: ^\[a-zA-Z0-9\]+.
    
    _Example_
    
    ```
    0XBWs000000ugHVOAY
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `Recipient`.

_Example_

```
{
  "to": "recipient@example.com",
  "individualId": "Individual__dlm/customer-001",
  "messageId": "email-welcome-001",
  "attributes": {
    "firstName": "Alice"
  }
}
```

#### Responses

*   **200** OK - The request was processed. Check `status` to find out whether the email was accepted for delivery. Acceptance doesn't confirm delivery.
    
    Media type: `application/json`. Schema: `SendResult`.
    
    _Example_
    
    ```
    {
      "requestId": "email-welcome-001",
      "to": "recipient@example.com",
      "status": "SUCCESS",
      "properties": {
        "deliveryId": "delivery-123",
        "channel": "email"
      }
    }
    ```
    
*   **400** Bad Request - The request is malformed, or a required field, such as `individualId` or `attributes`, is missing. The API rejects the request before it sends anything.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The authentication token is expired or invalid.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **403** Forbidden - The request is authenticated but isn't authorized.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - The send definition specified in the request wasn't found.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request was rate limited. Retry the request with exponential backoff.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected server error occurred. Investigate before you retry broadly.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry the request with exponential backoff and jitter.
    
    Media type: `application/json`. Schema: `Error`.
    

### POST Send an email to multiple recipients

`POST /messaging/email/v1/bulk`

Operation ID: `sendBulkEmail`. Tags: Messaging - Email.

Renders and sends an email to multiple recipients in a single request using the specified send definition. A bulk request can include up to 2,000 recipients.

#### Parameters

*   `sendDefinitionId` (query, string, required) The unique ID of the send definition.  
    Pattern: ^\[a-zA-Z0-9\]+.
    
    _Example_
    
    ```
    0XBWs000000ugHVOAY
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BulkSendRequest`.

_Example_

```
{
  "requestId": "email-welcome-batch-001",
  "recipients": [
    {
      "to": "john@example.com",
      "individualId": "Individual__dlm/user-001",
      "messageId": "email-welcome-user-001",
      "attributes": {
        "firstName": "John"
      }
    },
    {
      "to": "jane@example.com",
      "individualId": "Individual__dlm/user-002",
      "messageId": "email-welcome-user-002",
      "locale": "fr_FR",
      "attributes": {
        "firstName": "Jane"
      }
    }
  ]
}
```

#### Responses

*   **200** OK - The request was processed. The response contains a result for each recipient, in request order. Some recipients can fail even when the response status is `200`, so check the `status` of each result.
    
    Media type: `application/json`. Schema: `BulkSendResponse`.
    
    _Example_
    
    ```
    {
      "requestId": "email-welcome-batch-001",
      "recipients": [
        {
          "to": "john@example.com",
          "individualId": "Individual__dlm/user-001",
          "messageId": "email-welcome-user-001",
          "status": "SUCCESS",
          "properties": {
            "deliveryId": "delivery-123",
            "channel": "email"
          }
        },
        {
          "to": "jane@example.com",
          "individualId": "Individual__dlm/user-002",
          "messageId": "email-welcome-user-002",
          "status": "FAIL",
          "reasonCode": "SEND_FAILED",
          "reason": "Downstream send rejected"
        }
      ]
    }
    ```
    
*   **400** Bad Request - The request is malformed, or a required field, such as `individualId` or `attributes`, is missing. The API rejects the request before it sends anything.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The authentication token is expired or invalid.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **403** Forbidden - The request is authenticated but isn't authorized.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - The send definition specified in the request wasn't found.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request was rate limited. Retry the request with exponential backoff.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected server error occurred. Investigate before you retry broadly.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry the request with exponential backoff and jitter.
    
    Media type: `application/json`. Schema: `Error`.
    

### POST Preview a rendered email

`POST /messaging/email/v1/preview`

Operation ID: `previewEmail`. Tags: Messaging - Email.

Renders an email with the supplied data and returns the result without sending. Use the preview operation to confirm that a template and data combination renders correctly before you send. A complete email needs a subject and at least an HTML body or a plain-text body. These can come from the linked CMS content. If you supply the complete content inline, include `subject` and at least one of `body` or `text`.

#### Parameters

*   `sendDefinitionId` (query, string, required) The unique ID of the send definition.  
    Pattern: ^\[a-zA-Z0-9\]+.
    
    _Example_
    
    ```
    0XBWs000000ugHVOAY
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `individualId` (_string_, required) The recipient identifier used to resolve personalization data.
*   `attributes` (_Attributes_, required)

_Example_

```
{
  "individualId": "Individual__dlm/test-user",
  "attributes": {
    "firstName": "Alice",
    "company": "Northern Trail Outfitters"
  }
}
```

#### Responses

*   **200** Rendered email preview
    
    Media type: `application/json`. Schema: `object`.
    
    *   `response` (_object_)
        *   `subject` (_string_) The rendered subject line.
        *   `body` (_string_) The rendered HTML body.
        *   `text` (_string_) The rendered plain-text body.
        *   `preheader` (_string_) The rendered preheader text.
    
    _Example_
    
    ```
    {
      "response": {
        "subject": "Welcome to Northern Trail Outfitters, Alice!",
        "body": "<html>..rendered HTML..</html>",
        "text": "Welcome to NTO, Alice! ...",
        "preheader": "Your account is ready to use!"
      }
    }
    ```
    
*   **400** Bad Request - The request is malformed, or a required field, such as `individualId` or `attributes`, is missing. The API rejects the request before it sends anything.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The authentication token is expired or invalid.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **403** Forbidden - The request is authenticated but isn't authorized.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - The send definition specified in the request wasn't found.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request was rate limited. Retry the request with exponential backoff.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected server error occurred. Investigate before you retry broadly.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry the request with exponential backoff and jitter.
    
    Media type: `application/json`. Schema: `Error`.
    

## Schemas

### Recipient

*   `to` (_string (email)_, required) The recipient's email address.
*   `individualId` (_string_, required) The recipient's unique identifier in Data 360, in the format `Individual__dlm/{id}`.
*   `attributes` (_Attributes_, required)
*   `sendTimeAttributes` (_object_) Custom data that you track at send time for engagement reporting, such as account numbers, campaign identifiers, confirmation codes, or other business-specific metadata. Available for single email sends. Pass up to 50 string key-value pairs. A name can't be blank, start or end with whitespace, or contain `=` or `~|~`. A value can contain `=` but can't contain `~|~`. Invalid input returns `400`. For personalization values, use `attributes`.  
    Maximum properties: 50.
    
    Maximum properties: 50.
    
    Additional properties: `string`.
    
    _Example_
    
    ```
    {
      "OrderId": "123",
      "CampaignName": "Welcome"
    }
    ```
    
*   `messageId` (_string_) A unique identifier for this message, used for tracing and retries. Reuse the same value only when you retry the same send. Each `messageId` must be unique within a bulk request.
*   `from` (_string (email)_) Overrides the send definition's from address for this recipient.
*   `replyTo` (_string (email)_) Overrides the send definition's reply-to address for this recipient.
*   `locale` (_string_) A locale, such as `en_US`, that overrides the content's default locale for this recipient.
*   `cc` (_array of string (email)_) The CC email addresses.
*   `bcc` (_array of string (email)_) The BCC email addresses. Other recipients don't see BCC addresses.
*   `ttlSeconds` (_integer_) The maximum lifetime of the email, from 1 through 86,400 seconds (24 hours).  
    Minimum: 1. Maximum: 86400.
*   `subject` (_string_) Overrides the subject that the content renders for this recipient.
*   `body` (_string_) Overrides the HTML body that the content renders for this recipient.
*   `text` (_string_) Overrides the plain-text body that the content renders for this recipient.
*   `attachments` (_array of Attachment_) The files to attach to this recipient's email, as Base64 strings.

### SendResult

*   `requestId` (_string_) The identifier of the request. If you specified a `messageId`, this value matches it. Otherwise, the API generates a value.
*   `to` (_string_) The email address from the request.
*   `status` (_string_) Indicates whether the email was accepted for delivery. `SUCCESS` doesn't confirm delivery.  
    Allowed values: `SUCCESS`, `FAIL`.
*   `reasonCode` (_string_) The reason for the failure, such as `INVALID_RECIPIENT`, `SEND_FAILED`, or `RETRYABLE_SEND_FAILED`. Returned only when `status` is `FAIL`. The API can return other codes.
*   `reason` (_string_) A description of the failure. Returned only when `status` is `FAIL`.
*   `properties` (_object_)
    *   `deliveryId` (_string_) The delivery tracking identifier for the email.
    *   `channel` (_string_) The channel that processed the email.

### Error

*   `message` (_string_) A message that describes the error that occurred.

_Example_

```
{
  "message": "The send definition wasn't found."
}
```

### BulkSendRequest

*   `requestId` (_string_) A unique identifier for the batch, used for tracing and retries. Reuse the same value only when you retry the same batch.
*   `recipients` (_array of Recipient_, required) The recipients of the email. A request can include up to 2,000 recipients. Each recipient accepts the same fields as a single send.  
    Minimum items: 1. Maximum items: 2000.

### BulkSendResponse

*   `requestId` (_string_) The identifier of the batch. If you specified a `requestId`, this value matches it.
*   `recipients` (_array of BulkRecipientResult_) The result for each recipient in the request, in request order.

### Attributes

Personalization values expected by the published content. For content variables, supply values under `attributes.$content`, matching the content's schema. For free-form variables, such as `$firstName`, pass the value directly under `attributes`. For Apex-backed content, use the expression key configured by its data provider.

*   `$content` (_object_) The values for the content variables. The property names, casing, and types must match the content's schema.

### Attachment

*   `fileLocationType` (_string_, required) The type of file location. Set it to `base64`.  
    Allowed values: `base64`.
*   `fileLocation` (_string_, required) The file's bytes as a Base64 string, with no line breaks and no `data:...;base64,` prefix.
*   `fileName` (_string_, required) The file name, such as `invoice.pdf`. The extension must match the file format.
*   `contentType` (_string_, required) The file's MIME type. The API doesn't infer it from `fileName`, so always specify it. Other MIME types, including ZIP archives, aren't supported.  
    Allowed values: `application/pdf`, `text/calendar`, `image/jpeg`, `image/png`, `image/gif`, `image/webp`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `application/msword`, `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, `application/vnd.ms-excel`, `application/vnd.openxmlformats-officedocument.presentationml.presentation`, `application/vnd.ms-powerpoint`, `text/csv`, `text/plain`, `application/rtf`, `video/mp4`.

_Example_

```
{
  "fileLocationType": "base64",
  "fileLocation": "JVBERi0xLjQKJ...",
  "fileName": "invoice.pdf",
  "contentType": "application/pdf"
}
```

### BulkRecipientResult

Includes all fields of `SendResult`.

*   `individualId` (_string_) The recipient's Data 360 identifier from the request.
*   `messageId` (_string_) The `messageId` from the request.