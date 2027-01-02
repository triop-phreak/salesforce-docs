---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 143cf81f02fc10fc4c48a0479ee1c548e9a8882ab23ba8e510938b59773b975a
title: SMS - Send (Direct Send API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-sms-direct-send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-direct-send
source_site: developer.salesforce.com
content_type: documentation
content_hash: 939add59b41497f9ea34ee27621dec7b087663e056e94f4c4dc3b5f59cea5057
products:
  - Marketing Cloud Next
---
SMS - Send (Direct Send API)

# SMS - Send (Direct Send API)

Use Direct Send API to send transactional SMS messages. Each request references an SMS send definition that you create with the [SMS - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-send-definitions-connect?meta=createSmsSendDefinition). All operations require a Bearer token that has the `sfap_api` scope.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Send a message to a recipient | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-direct-send?meta=sendSms) | /messaging/sms/v1 |
| Send a message to multiple recipients | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-direct-send?meta=sendBulkSms) | /messaging/sms/v1/bulk |

SMS has no preview operation. Every request sends a real message, so test with a phone number that you control.

### Personalization

Put personalization values under the `$content` key in `attributes`. The `$content` key is case-sensitive. The property names and value types must match the schema of the content that's linked to the send definition. The schema is stored in `contentBody["sfdc_cms:schema"]` on the published content. Keep JSON types: send a number as a number, not a string. If the content has no variables, pass an empty `attributes` object.

The API also accepts flat values, such as `attributes.firstName`. The content schema doesn't describe or validate flat values, and a flat value doesn't fill a `$content` variable. Use `$content` for new integrations.

SMS doesn't accept message text in the request. The message text comes from the content that's linked to the send definition. To vary the text by recipient, use `$content` variables in that content.

### Response Status

A `200` response means that the request was processed. Check each recipient's `status` to find out whether the message was accepted for delivery. Malformed requests and requests that are missing required recipient fields return `400` before anything is sent.

A `FAIL` status includes a `reason` and a `reasonCode`, such as `INVALID_RECIPIENT`, `SEND_FAILED`, or `RETRYABLE_SEND_FAILED`. These aren't the only codes. A channel can return other codes.

A `SUCCESS` status means that the channel accepted the message for delivery. It doesn't confirm that the recipient received it. Use delivery events or reporting to get the final delivery status.

### Retries and Idempotency

Use `messageId` and `requestId` to make retries safe. Generate unique values, such as UUIDs, before the first attempt. Reuse the same values when you retry the same send, and don't reuse them for a new message. The deduplication window for SMS isn't documented, so a retry can still produce a second message.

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

*   `bearerAuth` (http) A Salesforce access token from the External Client App's client credentials flow. The token must have the `sfap_api` scope. Pass it in the `Authorization` header as `Bearer {token}`.
    *   HTTP scheme: bearer

## Operations

### POST Send a message to a single recipient

`POST /messaging/sms/v1`

Operation ID: `sendSms`. Tags: Messaging - SMS.

Sends an SMS message to one recipient by using the specified send definition.

#### Parameters

*   `sendDefinitionId` (query, string, required) The ID of the SMS send definition. SMS send definition IDs start with `539`.  
    Pattern: ^\[a-zA-Z0-9\]+.
    
    _Example_
    
    ```
    539000000000000AAA
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `Recipient`.

_Example_

```
{
  "to": "+14155550100",
  "individualId": "Individual__dlm/customer-001",
  "attributes": {
    "firstName": "Alice",
    "orderNumber": "ORD-1234"
  },
  "messageId": "sms-order-ORD-1234"
}
```

#### Responses

*   **200** OK - The request was processed. Check `status` to find out whether the message was accepted.
    
    Media type: `application/json`. Schema: `SendResult`.
    
    _Example_
    
    ```
    {
      "requestId": "sms-order-ORD-1234",
      "to": "+14155550100",
      "status": "SUCCESS",
      "properties": {
        "deliveryId": "delivery-123",
        "channel": "sms"
      }
    }
    ```
    
*   **400** Bad Request - The JSON is malformed, a required field is missing, or a field has the wrong type. The API rejects the request before it sends anything. Correct the request before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The access token is missing, expired, or invalid, or it doesn't have the `sfap_api` scope. Request a new token and retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - If the response has a JSON body, the send definition or its linked content wasn't found. Check the ID, and make sure that you're using the server (production or test) that matches your org. If the response body is empty, the SMS send route isn't available for your org. Contact your Salesforce admin or account team.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request exceeded a rate or concurrency limit. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected error occurred. Investigate before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    

### POST Send a message to multiple recipients

`POST /messaging/sms/v1/bulk`

Operation ID: `sendBulkSms`. Tags: Messaging - SMS.

Sends an SMS message to multiple recipients in one request by using the specified send definition. A bulk request can include up to 2,000 recipients.

#### Parameters

*   `sendDefinitionId` (query, string, required) The ID of the SMS send definition. SMS send definition IDs start with `539`.  
    Pattern: ^\[a-zA-Z0-9\]+.
    
    _Example_
    
    ```
    539000000000000AAA
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BulkSendRequest`.

_Example_

```
{
  "requestId": "sms-batch-2026-07-23-001",
  "recipients": [
    {
      "to": "+14155550100",
      "individualId": "Individual__dlm/customer-001",
      "attributes": {
        "firstName": "Alice"
      },
      "messageId": "sms-001"
    },
    {
      "to": "+14155550101",
      "individualId": "Individual__dlm/customer-002",
      "attributes": {
        "firstName": "Bob"
      },
      "messageId": "sms-002"
    }
  ]
}
```

#### Responses

*   **200** OK - The request was processed. The response contains a result for each recipient. Some recipients can fail even when the response status is `200`.
    
    Media type: `application/json`. Schema: `BulkSendResponse`.
    
    _Example_
    
    ```
    {
      "requestId": "sms-batch-2026-07-23-001",
      "recipients": [
        {
          "to": "+14155550100",
          "individualId": "Individual__dlm/customer-001",
          "messageId": "sms-001",
          "status": "SUCCESS",
          "properties": {
            "deliveryId": "delivery-123",
            "channel": "sms"
          }
        },
        {
          "to": "+14155550101",
          "individualId": "Individual__dlm/customer-002",
          "messageId": "sms-002",
          "status": "FAIL",
          "reasonCode": "SEND_FAILED",
          "reason": "Downstream send rejected"
        }
      ]
    }
    ```
    
*   **400** Bad Request - The JSON is malformed, a required field is missing, a field has the wrong type, `recipients` is empty, or two recipients have the same `messageId`. The API rejects the whole request before it sends anything. Correct the request before you retry. Problems with one recipient are returned as a `FAIL` status for that recipient instead.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The access token is missing, expired, or invalid, or it doesn't have the `sfap_api` scope. Request a new token and retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - If the response has a JSON body, the send definition or its linked content wasn't found. Check the ID, and make sure that you're using the server (production or test) that matches your org. If the response body is empty, the SMS send route isn't available for your org. Contact your Salesforce admin or account team.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request exceeded a rate or concurrency limit. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected error occurred. Investigate before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    

## Schemas

### Recipient

*   `to` (_string_, required) The recipient's phone number in E.164 format, such as `+14155550100`.
*   `individualId` (_string_, required) The recipient's unique identifier in Data 360, in the format `Individual__dlm/{id}`.
*   `attributes` (_object_, required) The personalization values for the message. Put values under the `$content` key. If the content has no variables, pass an empty object.
    *   `$content` (_object_) The values for the variables in the linked content. The property names, casing, and types must match the content schema.
*   `messageId` (_string_) A unique identifier for this message, used for idempotency and tracing. Reuse the same value only when you retry the same send. Each `messageId` must be unique within a bulk request.
*   `ttlSeconds` (_integer_) The maximum lifetime of the message, from 1 through 86,400 seconds (24 hours).  
    Minimum: 1. Maximum: 86400.

### SendResult

*   `requestId` (_string_) The identifier of the request. If you specified a `messageId`, this value matches it. Otherwise, the API generates a value.
*   `to` (_string_) The phone number that the message was sent to.
*   `status` (_string_) Indicates whether the channel accepted the message for delivery.  
    Allowed values: `SUCCESS`, `FAIL`.
*   `reasonCode` (_string_) The reason for the failure, such as `INVALID_RECIPIENT`, `SEND_FAILED`, or `RETRYABLE_SEND_FAILED`. Returned only when `status` is `FAIL`. The API can return other codes.
*   `reason` (_string_) A description of the failure. Returned only when `status` is `FAIL`.
*   `properties` (_object_)
    *   `deliveryId` (_string_) The delivery tracking identifier for the message.
    *   `channel` (_string_) The channel that processed the message.

### Error

*   `status` (_integer_) The HTTP status code.
*   `error` (_string_) The HTTP status text.
*   `message` (_string_) A message that describes the error.
*   `path` (_string_) The route that was called.

_Example_

```
{
  "status": 404,
  "error": "Not Found",
  "message": "BulkMessage not found: 539000000000000AAA",
  "path": "/messaging/sms/v1/bulk"
}
```

### BulkSendRequest

*   `requestId` (_string_) A unique identifier for the batch, used for idempotency and tracing. Reuse the same value only when you retry the same batch.
*   `recipients` (_array of Recipient_, required) The recipients of the message. A request can include up to 2,000 recipients.  
    Minimum items: 1. Maximum items: 2000.

### BulkSendResponse

*   `requestId` (_string_) The identifier of the batch. If you specified a `requestId`, this value matches it.
*   `recipients` (_array of BulkRecipientResult_) The result for each recipient in the request.

### BulkRecipientResult

Includes all fields of `SendResult`.

*   `individualId` (_string_) The recipient's Data 360 identifier from the request.
*   `messageId` (_string_) The `messageId` from the request.