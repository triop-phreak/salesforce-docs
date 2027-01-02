---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ab8ff9c4a3ceb9d975ef9689c593f814271abcd6f3502b382aae018b99119f3
title: Mobile Push - Send (Direct Send API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-push-direct-send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfecc03dbb3a82a118a594111636881b1f3bacf80996e2ec21e9dbff399d00fc
products:
  - Marketing Cloud Next
---
Mobile Push - Send (Direct Send API)

# Mobile Push - Send (Direct Send API)

Use Direct Send API to send transactional mobile push notifications. Each request references a Push send definition that you create with the [Mobile Push - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-send-definitions-connect?meta=createPushSendDefinition). All operations require a Bearer token that has the `sfap_api` scope.

This table lists the use cases that the API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Send a push notification to a device | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send?meta=sendPush) | /messaging/push/v1 |
| Send a push notification to multiple devices | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send?meta=sendBulkPush) | /messaging/push/v1/bulk |

Push has no preview operation. Every request sends a real notification, so test with a device that you control.

### Personalization

Put personalization values under the `$content` key in `attributes`. The `$content` key is case-sensitive. The property names and value types must match the schema of the content that's linked to the send definition. The schema is stored in `contentBody["sfdc_cms:schema"]` on the published content. Keep JSON types: send a number as a number, not a string. If the content has no variables, pass an empty `attributes` object.

The API also accepts flat values, such as `attributes.firstName`. The content schema doesn't describe or validate flat values, and a flat value doesn't fill a `$content` variable. Use `$content` for new integrations.

Push supports per-recipient `title` and `body` overrides. Omit either field to render that value from the linked content.

### Response Status

A `200` response means that the request was processed. Check each recipient's `status` to find out whether the notification was accepted for delivery. Malformed requests and requests that are missing required recipient fields return `400` before anything is sent.

A `FAIL` status includes a `reason` and a `reasonCode`, such as `INVALID_RECIPIENT`, `SEND_FAILED`, or `RETRYABLE_SEND_FAILED`. These aren't the only codes. A channel can return other codes.

A `SUCCESS` status means that the channel accepted the notification for delivery. It doesn't confirm that the device received it. Use delivery events or reporting to get the final delivery status.

### Retries and Idempotency

Use `messageId` and `requestId` to make retries safe. Generate unique values, such as UUIDs, before the first attempt. Reuse the same values when you retry the same send, and don't reuse them for a new notification. Push deduplicates requests by tenant, `requestId`, and `messageId` for 24 hours. Use new `requestId` and `messageId` values for each new notification.

Retry `429` and `503` responses with exponential backoff and jitter. Limit the number of attempts. For a bulk `200` response, don't resend the whole batch. Resend only the failed recipients that you want to retry.

Base error handling on the HTTP status code, not the `message` text, which is general and can change.

### Limits

A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer. The rendered notification content must be under 4 KB.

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

### POST Send a push notification to a single device

`POST /messaging/push/v1`

Operation ID: `sendPush`. Tags: Messaging - Push.

Sends a push notification to one registered device by using the specified send definition.

#### Parameters

*   `sendDefinitionId` (query, string, required) The ID of the Push send definition. Push send definition IDs start with `539`.  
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
  "deviceId": "DEVICE_ID_1",
  "individualId": "Individual__dlm/customer-001",
  "attributes": {
    "firstName": "Alice"
  },
  "messageId": "push-001",
  "title": "Your order shipped",
  "body": "Order ORD-1234 is on the way."
}
```

#### Responses

*   **200** OK - The request was processed. Check `status` to find out whether the notification was accepted.
    
    Media type: `application/json`. Schema: `SendResult`.
    
    _Example_
    
    ```
    {
      "requestId": "push-001",
      "to": "DEVICE_ID_1",
      "status": "SUCCESS",
      "properties": {
        "deliveryId": "delivery-123"
      }
    }
    ```
    
*   **400** Bad Request - The JSON is malformed, a required field is missing, or a field has the wrong type. The API rejects the request before it sends anything. Correct the request before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** Unauthorized - The access token is missing, expired, or invalid, or it doesn't have the `sfap_api` scope. Request a new token and retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** Not Found - If the response has a JSON body, the send definition or its linked content wasn't found. Check the ID, and make sure that you're using the server (production or test) that matches your org. If the response body is empty, the Push send route isn't available for your org. Contact your Salesforce admin or account team.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request exceeded a rate or concurrency limit. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected error occurred. Investigate before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    

### POST Send a push notification to multiple devices

`POST /messaging/push/v1/bulk`

Operation ID: `sendBulkPush`. Tags: Messaging - Push.

Sends a push notification to multiple registered devices in one request by using the specified send definition. A bulk request can include up to 2,000 recipients.

#### Parameters

*   `sendDefinitionId` (query, string, required) The ID of the Push send definition. Push send definition IDs start with `539`.  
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
  "requestId": "push-batch-001",
  "recipients": [
    {
      "deviceId": "DEVICE_ID_1",
      "individualId": "Individual__dlm/customer-001",
      "attributes": {
        "firstName": "Alice"
      },
      "messageId": "push-001"
    },
    {
      "deviceId": "DEVICE_ID_2",
      "individualId": "Individual__dlm/customer-002",
      "attributes": {
        "firstName": "Bob"
      },
      "messageId": "push-002",
      "title": "Your order shipped",
      "body": "Order ORD-1234 is on the way."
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
      "requestId": "push-batch-001",
      "recipients": [
        {
          "to": "DEVICE_ID_1",
          "individualId": "Individual__dlm/customer-001",
          "messageId": "push-001",
          "status": "SUCCESS",
          "properties": {
            "deliveryId": "delivery-123"
          }
        },
        {
          "to": "DEVICE_ID_2",
          "individualId": "Individual__dlm/customer-002",
          "messageId": "push-002",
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
    
*   **404** Not Found - If the response has a JSON body, the send definition or its linked content wasn't found. Check the ID, and make sure that you're using the server (production or test) that matches your org. If the response body is empty, the Push send route isn't available for your org. Contact your Salesforce admin or account team.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **429** Too Many Requests - The request exceeded a rate or concurrency limit. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **500** Internal Server Error - An unexpected error occurred. Investigate before you retry.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **503** Service Unavailable - A downstream service failed temporarily. Retry with exponential backoff, and use the same `requestId` and `messageId` values.
    
    Media type: `application/json`. Schema: `Error`.
    

## Schemas

### Recipient

*   `deviceId` (_string_, required) The registered device ID. The service uses the device registration to find the device token and platform. Don't pass `deviceToken` or `devicePlatform`.
*   `individualId` (_string_, required) The recipient's unique identifier in Data 360, in the format `Individual__dlm/{id}`.
*   `attributes` (_object_, required) The personalization values for the notification. Put values under the `$content` key. If the content has no variables, pass an empty object.
    *   `$content` (_object_) The values for the variables in the linked content. The property names, casing, and types must match the content schema.
*   `messageId` (_string_) A unique identifier for this notification, used for idempotency and tracing. Reuse the same value only when you retry the same send. Each `messageId` must be unique within a bulk request.
*   `title` (_string_) Overrides the notification title for this recipient. If you omit it, the title comes from the linked content.
*   `body` (_string_) Overrides the notification body for this recipient. If you omit it, the body comes from the linked content.

### SendResult

*   `requestId` (_string_) The identifier of the request. If you specified a `messageId`, this value matches it. Otherwise, the API generates a value.
*   `to` (_string_) The device ID that the notification was sent to.
*   `status` (_string_) Indicates whether the channel accepted the notification for delivery.  
    Allowed values: `SUCCESS`, `FAIL`.
*   `reasonCode` (_string_) The reason for the failure, such as `INVALID_RECIPIENT`, `SEND_FAILED`, or `RETRYABLE_SEND_FAILED`. Returned only when `status` is `FAIL`. The API can return other codes.
*   `reason` (_string_) A description of the failure. Returned only when `status` is `FAIL`.
*   `properties` (_object_)
    *   `deliveryId` (_string_) The delivery tracking identifier for the notification.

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
  "path": "/messaging/push/v1/bulk"
}
```

### BulkSendRequest

*   `requestId` (_string_) A unique identifier for the batch, used for idempotency and tracing. Reuse the same value only when you retry the same batch.
*   `recipients` (_array of Recipient_, required) The recipients of the notification. A request can include up to 2,000 recipients.  
    Minimum items: 1. Maximum items: 2000.

### BulkSendResponse

*   `requestId` (_string_) The identifier of the batch. If you specified a `requestId`, this value matches it.
*   `recipients` (_array of BulkRecipientResult_) The result for each recipient in the request.

### BulkRecipientResult

Includes all fields of `SendResult`.

*   `individualId` (_string_) The recipient's Data 360 identifier from the request.
*   `messageId` (_string_) The `messageId` from the request.