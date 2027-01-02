---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e62ca28f521d79ae770e77d16aeca2afc698597847d96c74806a4aa8bed0b4
title: Send RCS Transactional Messages Through Direct Send API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-direct-send-rcs.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-rcs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90d83550c66353f936da8fbdead64ce32cf79022bb027ef8ce09b172452c5791
products:
  - Marketing Cloud Next
---
# Send RCS Transactional Messages Through Direct Send API

Use Direct Send APIs to send transactional RCS messages to one or more phone numbers. Rich content, such as cards, media, and suggestions, comes from the published Salesforce CMS content that's linked to the send definition. You personalize the message with values that you pass in the request.

**important:** RCS has no preview operation. Every request sends a real message, so test with a phone number that you control. To add a test number to your RCS agent, see [Set Up RCS Agent](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&type=5) in Salesforce Help.

## Prerequisites

- An access token that has the `sfap_api` scope. The token's Run As user must have permission to create send definitions. See [Connect to Direct Send APIs](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-connect-apis/mc-connect-apis-direct-send.md).
- API version 68.0 or later for the send definition request.
- An active RCS Messaging Channel and its record ID. To set up an RCS agent, see [Salesforce Help](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&type=5).
- Published RCS content in Salesforce CMS, of type `sfdc_cms__rcs`, and its `ContentKey`.
- An opt-in for each recipient's phone number. See [Consent](#consent).

If you already have a send definition ID, skip to step 2.

## Step 1: Create an RCS Send Definition

Create the send definition on your org's My Domain host. The sender is the record ID of an active RCS Messaging Channel. Don't pass the external RCS agent identifier or the channel's developer name.

```bash
curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/data/v68.0/connect/e360/rcs/sendDefinition" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "order-update-rcs@1.0.0",
    "senderId": "YOUR_RCS_MESSAGING_CHANNEL_ID",
    "managedContentKey": "YOUR_RCS_CONTENT_KEY",
    "communicationSubscription": "YOUR_SUBSCRIPTION_NAME"
  }'
```

Replace the placeholders with your own values.

- `YOUR_DOMAIN`: Your org's My Domain name.
- `YOUR_ACCESS_TOKEN`: Your access token.
- `YOUR_RCS_MESSAGING_CHANNEL_ID`: The record ID of the RCS Messaging Channel.
- `YOUR_RCS_CONTENT_KEY`: The `ContentKey` of the published RCS content.
- `YOUR_SUBSCRIPTION_NAME`: The name of the communication subscription. RCS requires one.

The response contains the `sendDefinitionId`. Save it for the next step.

You can also pass these optional fields.

| Field                  | Description                                                                                                                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `messagePurpose`       | `PROMOTIONAL` or `TRANSACTIONAL`. Required if you don't pass `managedContentKey`, or if the content has no purpose. If the content has a purpose, this value must match it. See [Message Purpose](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#message-purpose). |
| `messageSendTiming`    | `Anytime`, `NotDuringActiveSession`, or `NotDuringOpenSession`. See [Send Timing](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#send-timing).                                                                                                                     |
| `clickTrackingEnabled` | Indicates whether link clicks are tracked.                                                                                                                                                                                                                         |
| `dataSpaceName`        | The developer name of a data space. If you omit it, the API uses the default data space.                                                                                                                                                                           |
| `campaignId`           | The ID of a Salesforce campaign.                                                                                                                                                                                                                                   |
| `description`          | A description of up to 4,000 characters.                                                                                                                                                                                                                           |

For every field, see [RCS - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-send-definitions-connect?meta=createRcsSendDefinition). If the request fails, see [Troubleshoot Send Definition Errors](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md#troubleshoot-send-definition-errors).

## Step 2: Send to One Recipient

Send the message through the Salesforce API gateway. Pass the send definition ID in the `sendDefinitionId` query parameter.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/rcs/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "+14155550100",
    "individualId": "Individual__dlm/customer-001",
    "attributes": {
      "firstName": "Alice",
      "offerCode": "SUMMER26"
    },
    "messageId": "rcs-offer-001"
  }'
```

Replace `YOUR_SEND_DEFINITION_ID` with the ID from step 1. For a test org, use `https://test.api.salesforce.com/automation/actions360` as the base URL.

| Field          | Required | Description                                                                                                                                 |
| -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `to`           | Yes      | The destination phone number in E.164 format, such as `+14155550100`.                                                                       |
| `individualId` | Yes      | The recipient's identity, used for processing and correlation.                                                                              |
| `attributes`   | Yes      | The personalization values. If the content has no variables, pass an empty object. See [Personalize the Message](#personalize-the-message). |
| `messageId`    | No       | A unique ID for the message, used for idempotency and tracing. If you omit it, the service generates one.                                   |

A `200` response means that the request was processed. Check the recipient's `status`, `SUCCESS` or `FAIL`, to find out whether the message was accepted for delivery. Acceptance doesn't confirm delivery. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Step 3: Send to Multiple Recipients

To send one message to many phone numbers, post to the `/bulk` endpoint. Pass a `recipients` array and an optional batch-level `requestId`. A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/rcs/v1/bulk?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "rcs-batch-001",
    "recipients": [
      {
        "to": "+14155550100",
        "individualId": "Individual__dlm/customer-001",
        "attributes": {"firstName": "Alice"},
        "messageId": "rcs-001"
      },
      {
        "to": "+14155550101",
        "individualId": "Individual__dlm/customer-002",
        "attributes": {"firstName": "Bob"},
        "messageId": "rcs-002"
      }
    ]
  }'
```

The response contains a result for each recipient. Some recipients can fail even when others succeed, so check every `recipients[].status`. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Personalize the Message

Put personalization values under the `$content` key in `attributes`. The property names and value types come from the linked content's schema, which is stored in `contentBody["sfdc_cms:schema"]`. The property names and casing must match the schema. Values keep their JSON types, so send a number as a number, not as a string.

The API also accepts flat values, such as `attributes.firstName`. The content schema doesn't describe or validate flat values, and a flat value doesn't fill a `$content` variable. Use `$content` for new integrations.

All rich content, such as cards, media, and suggestions, comes from the linked CMS content. The send request doesn't accept rich cards, media, suggestions, or other content overrides. To change how the message looks, change the content in Salesforce CMS.

## Consent

RCS checks consent when you send, for transactional and promotional messages. The send looks for an opt-in for the phone number under the send definition's communication subscription and the RCS channel. A number that has no consent record counts as opted out, and the message is suppressed.

A suppressed message can still return `"status": "SUCCESS"`, because `SUCCESS` means that the message was accepted for delivery. If a test message doesn't arrive, check the recipient's opt-in first.

An opt-out on the phone number overrides a subscription opt-in. The number stays suppressed until the opt-out is reversed.

## See Also

- [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md)
- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md)
- [Send RCS Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-rcs-transactional-messages-on-demand-flow.md)
- _API Reference_: [RCS - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-direct-send?meta=Summary)
- _API Reference_: [RCS - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-send-definitions-connect?meta=Summary)
