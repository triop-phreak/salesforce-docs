---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1848a48befc88eda67578e6b0c9379e9423401c22cc9c552077d2d4357415991
title: Send Mobile Push Transactional Notifications Through Direct Send API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-direct-send-push.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-push.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a2a15cda2f5d90bbdc6b4300c41caa0ed79a12535bc7c006e8c42ffb8ac101
products:
  - Marketing Cloud Next
---
# Send Mobile Push Transactional Notifications Through Direct Send API

Use Direct Send APIs to send transactional push notifications to one or more registered devices. The notification comes from the published Salesforce CMS content that's linked to the send definition. Personalize it or override its title and body for each recipient.

**important:** Push has no preview operation. Every request sends a real notification, so test with a device that you control.

## Prerequisites

- An access token that has the `sfap_api` scope. The token's Run As user must have permission to create send definitions. See [Connect to Direct Send APIs](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-connect-apis/mc-connect-apis-direct-send.md).
- API version 68.0 or later for the send definition request.
- A mobile app in your org and its Application Identifier.
- Published push content in Salesforce CMS, of type `sfdc_cms__pushNotification`. If the content isn't a Basic notification, such as a Carousel, you also need a button-set label that's configured on the mobile app.
- A registered device ID for each recipient. Direct Send doesn't look up devices or device tokens for you.

If you already have a send definition ID, skip to step 2.

## Step 1: Create a Push Send Definition

Create the send definition on your org's My Domain host. Push identifies the app with `mobileAppId`, which is the mobile app's Application Identifier. It isn't the app's Salesforce record ID or a Messaging Channel ID.

```bash
curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/data/v68.0/connect/e360/push/sendDefinition" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "order-update-push@1.0.0",
    "mobileAppId": "YOUR_APPLICATION_IDENTIFIER",
    "managedContentKey": "YOUR_PUSH_CONTENT_KEY",
    "clickTrackingEnabled": false
  }'
```

Replace the placeholders with your own values.

- `YOUR_DOMAIN`: Your org's My Domain name.
- `YOUR_ACCESS_TOKEN`: Your access token.
- `YOUR_APPLICATION_IDENTIFIER`: The mobile app's Application Identifier.
- `YOUR_PUSH_CONTENT_KEY`: The `ContentKey` of the published push content.

The response contains the `sendDefinitionId`. Save it for the next step.

The example uses Basic notification content, which doesn't need `categoryName`. For other notification types, such as Carousel, pass `categoryName` with a button-set label that's configured on the mobile app. If you omit it, the request returns `categoryName is required when managed content is not a Basic notification.`

Push send definitions don't use a message purpose or a communication subscription. Don't pass `senderId`, `fromAddress`, `messagePurpose`, `communicationSubscription`, `messageTrigger`, or `messageSendTiming`.

You can also pass these optional fields.

| Field           | Description                                                                              |
| --------------- | ---------------------------------------------------------------------------------------- |
| `dataSpaceName` | The developer name of a data space. If you omit it, the API uses the default data space. |
| `campaignId`    | The ID of a Salesforce campaign.                                                         |
| `description`   | A description of up to 4,000 characters.                                                 |

For every field, see [Mobile Push - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-send-definitions-connect?meta=createPushSendDefinition). If the request fails, see [Troubleshoot Send Definition Errors](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md#troubleshoot-send-definition-errors).

## Step 2: Send to One Recipient

Send the notification through the Salesforce API gateway. Pass the send definition ID in the `sendDefinitionId` query parameter. Push sends to a `deviceId`, not to a phone number or email address.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/push/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": "YOUR_DEVICE_ID",
    "individualId": "Individual__dlm/customer-001",
    "attributes": { "firstName": "Alice" },
    "messageId": "push-001"
  }'
```

Replace these placeholders.

- `YOUR_SEND_DEFINITION_ID`: The ID from step 1.
- `YOUR_DEVICE_ID`: The registered device ID.

For a test org, use `https://test.api.salesforce.com/automation/actions360` as the base URL.

| Field          | Required | Description                                                                                                                                           |
| -------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deviceId`     | Yes      | The registered device ID. The service resolves the device token and platform from the registration.                                                   |
| `individualId` | Yes      | The recipient's identity, used for processing and correlation.                                                                                        |
| `attributes`   | Yes      | The personalization values. If the content has no variables, pass an empty object. See [Personalize the Notification](#personalize-the-notification). |
| `messageId`    | No       | A unique ID for the message, used for idempotency and tracing. If you omit it, the service generates one.                                             |
| `title`        | No       | Overrides the notification title for this recipient.                                                                                                  |
| `body`         | No       | Overrides the notification body for this recipient.                                                                                                   |

Don't pass `deviceToken` or `devicePlatform`. The API doesn't accept them.

The response has the same shape as the other channels. The `to` field contains the `deviceId` from the request. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Step 3: Send to Multiple Recipients

To send to many devices, post to the `/bulk` endpoint. Pass a `recipients` array and an optional batch-level `requestId`. A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer. The rendered notification content must be under 4 KB. Each recipient can render the linked content or have its own `title` and `body`. See [Override the Title or Body](#override-the-title-or-body).

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/push/v1/bulk?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "push-batch-001",
    "recipients": [
      {
        "deviceId": "DEVICE_ID_1",
        "individualId": "Individual__dlm/customer-001",
        "attributes": { "firstName": "Alice" },
        "messageId": "push-101"
      },
      {
        "deviceId": "DEVICE_ID_2",
        "individualId": "Individual__dlm/customer-002",
        "attributes": {},
        "messageId": "push-102",
        "title": "Your order shipped",
        "body": "Order ORD-1234 is on the way."
      }
    ]
  }'
```

Replace `DEVICE_ID_1` and `DEVICE_ID_2` with registered device IDs.

The response contains a result for each recipient. Some recipients can fail even when others succeed, so check every `recipients[].status`. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Personalize the Notification

Put the values that your content reads under the `$content` key in `attributes`. The property names and types come from the published content's schema, which is stored in `contentBody["sfdc_cms:schema"]`. For example, this push content reads `$content.firstName`.

```json
{
  "sfdc_cms:pushNotificationContentMessage": "Hello from {{$content.firstName}}",
  "sfdc_cms:pushNotificationContentSubTitle": "Direct send"
}
```

The property names and casing must match the schema. Values keep their JSON types. The API also accepts flat values, such as `attributes.firstName`, but a flat value doesn't fill a `$content` variable. Use `$content` for new integrations.

## Override the Title or Body

Push supports per-recipient `title` and `body` overrides. Omit either field to render that value from the linked content.

```json
{
  "deviceId": "YOUR_DEVICE_ID",
  "individualId": "Individual__dlm/customer-002",
  "attributes": {},
  "messageId": "push-002",
  "title": "Your order shipped",
  "body": "Order ORD-1234 is on the way."
}
```

## Deduplication

Push deduplicates notifications on the tenant, `requestId`, and `messageId` for 24 hours. Use new `requestId` and `messageId` values for each new notification, including when you rerun a test. Reuse the same values only when you retry the same send.

## See Also

- [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md)
- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md)
- _API Reference_: [Mobile Push - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send?meta=Summary)
- _API Reference_: [Mobile Push - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-send-definitions-connect?meta=Summary)
