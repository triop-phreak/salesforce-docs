---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79ad4d8434e5b9ecbe8cef81cadccf2250b05b5fbbb08da404a3629f2f848f76
title: Send SMS Transactional Messages Through Direct Send API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-direct-send-sms.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-sms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9036dbed0bdd76de847d3c8065d7503f3925fd1690c878651eca11c29d511d42
products:
  - Marketing Cloud Next
---
# Send SMS Transactional Messages Through Direct Send API

Use Direct Send APIs to send transactional SMS messages to one or more phone numbers. The message text comes from the published Salesforce CMS content that's linked to the send definition, and you personalize it with values that you pass in the request.

**important:** SMS has no preview operation. Every request sends a real message, so test with a phone number that you control.

## Prerequisites

- An access token that has the `sfap_api` scope. The token's Run As user must have permission to create send definitions. See [Connect to Direct Send APIs](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-connect-apis/mc-connect-apis-direct-send.md).
- API version 68.0 or later for the send definition request.
- An active SMS Messaging Channel and its record ID.
- Published SMS content in Salesforce CMS, of type `sfdc_cms__sms`, and its `ContentKey`.
- An opt-in for each recipient's phone number. See [Consent](#consent).

If you already have a send definition ID, skip to step 2.

## Step 1: Create an SMS Send Definition

Create the send definition on your org's My Domain host. The sender is the record ID of an active SMS Messaging Channel, which starts with `0Mj`.

```bash
curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/data/v68.0/connect/e360/sms/sendDefinition" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "order-update-sms@1.0.0",
    "senderId": "YOUR_SMS_MESSAGING_CHANNEL_ID",
    "managedContentKey": "YOUR_SMS_CONTENT_KEY",
    "communicationSubscription": "YOUR_SUBSCRIPTION_NAME",
    "messageSendTiming": "NotDuringActiveSession"
  }'
```

Replace the placeholders with your own values.

- `YOUR_DOMAIN`: Your org's My Domain name.
- `YOUR_ACCESS_TOKEN`: Your access token.
- `YOUR_SMS_MESSAGING_CHANNEL_ID`: The record ID of the SMS Messaging Channel.
- `YOUR_SMS_CONTENT_KEY`: The `ContentKey` of the published `sfdc_cms__sms` content.
- `YOUR_SUBSCRIPTION_NAME`: The name of the communication subscription. Whether SMS requires one depends on your org's consent settings. When a promotional subscription is required and you omit it, the API uses the `Marketing` subscription, which must be configured in your org.

`messageSendTiming` controls whether the message can be sent during an active or open messaging session with the recipient. See [Send Timing](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#send-timing).

The response contains the `sendDefinitionId`. Save it for the next step.

You can also pass these optional fields.

| Field                  | Description                                                                                                                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `messagePurpose`       | `PROMOTIONAL` or `TRANSACTIONAL`. Required if you don't pass `managedContentKey`, or if the content has no purpose. If the content has a purpose, this value must match it. See [Message Purpose](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#message-purpose). |
| `clickTrackingEnabled` | Indicates whether link clicks are tracked.                                                                                                                                                                                                                         |
| `dataSpaceName`        | The developer name of a data space. If you omit it, the API uses the default data space.                                                                                                                                                                           |
| `campaignId`           | The ID of a Salesforce campaign.                                                                                                                                                                                                                                   |
| `description`          | A description of up to 4,000 characters.                                                                                                                                                                                                                           |

For every field, see [SMS - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-send-definitions-connect?meta=createSmsSendDefinition). If the request fails, see [Troubleshoot Send Definition Errors](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md#troubleshoot-send-definition-errors).

## Step 2: Send to One Recipient

Send the message through the Salesforce API gateway. Pass the send definition ID in the `sendDefinitionId` query parameter.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/sms/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "+14155550100",
    "individualId": "Individual__dlm/customer-001",
    "attributes": {
      "firstName": "Alice",
      "orderNumber": "ORD-1234"
    },
    "messageId": "sms-order-ORD-1234"
  }'
```

Replace `YOUR_SEND_DEFINITION_ID` with the ID from step 1. For a test org, use `https://test.api.salesforce.com/automation/actions360` as the base URL.

| Field          | Required | Description                                                                                                                                 |
| -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `to`           | Yes      | The destination phone number in E.164 format, such as `+14155550100`.                                                                       |
| `individualId` | Yes      | The recipient's identity, used for processing and correlation.                                                                              |
| `attributes`   | Yes      | The personalization values. If the content has no variables, pass an empty object. See [Personalize the Message](#personalize-the-message). |
| `messageId`    | No       | A unique ID for the message, used for idempotency and tracing. If you omit it, the service generates one.                                   |
| `ttlSeconds`   | No       | The maximum lifetime of the message, from 1 through 86,400 seconds (24 hours).                                                              |

SMS doesn't accept content overrides. The text comes from the content that's linked to the send definition.

A `200` response means that the request was processed. Check the recipient's `status`, `SUCCESS` or `FAIL`, to find out whether the message was accepted for delivery. Acceptance doesn't confirm delivery. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Step 3: Send to Multiple Recipients

To send one message to many phone numbers, post to the `/bulk` endpoint. Pass a `recipients` array and an optional batch-level `requestId`. A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/sms/v1/bulk?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "sms-batch-001",
    "recipients": [
      {
        "to": "+14155550100",
        "individualId": "Individual__dlm/customer-001",
        "attributes": {"firstName": "Alice"},
        "messageId": "sms-001"
      },
      {
        "to": "+14155550101",
        "individualId": "Individual__dlm/customer-002",
        "attributes": {"firstName": "Bob"},
        "messageId": "sms-002"
      }
    ]
  }'
```

The response contains a result for each recipient. Some recipients can fail even when others succeed, so check every `recipients[].status`. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Personalize the Message

Put personalization values under the `$content` key in `attributes`. Three things must line up.

1. The CMS content declares the property in its schema, which is stored in `contentBody["sfdc_cms:schema"]` on the published content.
2. The content's text references the property under `$content`.
3. The send request supplies the value under `attributes.$content`.

The `$content` key is case-sensitive, and the property names must match the schema exactly. Values keep their JSON types, so send a number as a number, not as a string. Supply every property that the schema requires.

The API also accepts flat values, such as `attributes.firstName`. The content schema doesn't describe or validate flat values, and a flat value doesn't fill a `$content` variable. Use `$content` for new integrations.

## Consent

When consent checking applies, make sure that the recipient has opted in to the communication subscription that the send definition uses. The send looks for an opt-in for the phone number under that subscription and the SMS channel. A number that has no consent record counts as opted out, and the message is suppressed.

A suppressed message can still return `"status": "SUCCESS"`, because `SUCCESS` means that the message was accepted for delivery. If a test message doesn't arrive, check the recipient's opt-in first.

An opt-out on the phone number, such as one recorded when someone replies `STOP`, overrides a subscription opt-in. The number stays suppressed until the opt-out is reversed.

## See Also

- [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md)
- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md)
- _API Reference_: [SMS - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-direct-send?meta=Summary)
- _API Reference_: [SMS - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-send-definitions-connect?meta=Summary)
