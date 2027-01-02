---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa541b68746432cffe70ef2e3c58040ffde3ec79b1fceefee984e80d089db7a3
title: Send Email Transactional Messages Through Direct Send API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-transactional-messages/mc-direct-send-email.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c68c46995bf1853903b6566bc164d8adf4fd2022c5a8f74d765298b788cd4175
products:
  - Marketing Cloud Next
---
# Send Email Transactional Messages Through Direct Send API

Use Direct Send APIs to preview and send transactional email to one or more recipients. The email comes from the published Salesforce CMS content that's linked to the send definition. Personalize it with values that you pass in the request and override parts of it or add attachments for each recipient.

## Prerequisites

- An access token that has the `sfap_api` scope. The token's Run As user must have permission to create send definitions. See [Connect to Direct Send APIs](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-connect-apis/mc-connect-apis-direct-send.md).
- API version 68.0 or later for the send definition request.
- A sender address on a domain that's authorized for email sending in your org. See [Set Up and Authenticate a Sending Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm&type=5) in Salesforce Help.
- Published email content in Salesforce CMS, of type `sfdc_cms__email`, and its `ContentKey`. For content-variable personalization, supply values under `attributes.$content` that match the published content's schema.

If you already have a send definition ID, skip to step 2.

## Step 1: Create an Email Send Definition

Create the send definition on your org's My Domain host. The sender is the `fromAddress`.

```bash
curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/data/v68.0/connect/e360/email/sendDefinition" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "welcome-email@1.0.0",
    "fromAddress": "noreply@YOUR_AUTHORIZED_DOMAIN",
    "managedContentKey": "YOUR_EMAIL_CONTENT_KEY",
    "communicationSubscription": "YOUR_SUBSCRIPTION_NAME"
  }'
```

Replace the placeholders with your own values.

- `YOUR_DOMAIN`: Your org's My Domain name.
- `YOUR_ACCESS_TOKEN`: Your access token.
- `YOUR_AUTHORIZED_DOMAIN`: A domain that's authorized for email sending in your org.
- `YOUR_EMAIL_CONTENT_KEY`: The `ContentKey` of the published email content.
- `YOUR_SUBSCRIPTION_NAME`: The name of the communication subscription. Whether Email requires one depends on your org's consent settings. When a promotional subscription is required and you omit it, the API uses the `Marketing` subscription, which must be configured in your org.

Use role-based sender addresses, such as `noreply@`, `support@`, or `orders@`. Email send definition names must be unique in your org.

The response contains the `sendDefinitionId`. Save it for the next steps.

You can also pass these optional fields.

| Field                  | Description                                                                                                                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `fromName`             | The sender's display name.                                                                                                                                                                                                                                         |
| `replyToAddress`       | The reply-to email address.                                                                                                                                                                                                                                        |
| `replyToName`          | The reply-to display name.                                                                                                                                                                                                                                         |
| `messagePurpose`       | `PROMOTIONAL` or `TRANSACTIONAL`. Required if you don't pass `managedContentKey`, or if the content has no purpose. If the content has a purpose, this value must match it. See [Message Purpose](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#message-purpose). |
| `openTrackingEnabled`  | Indicates whether email opens are tracked. Email is the only channel with open tracking. See [Tracking](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md#tracking).                                                                                                  |
| `clickTrackingEnabled` | Indicates whether link clicks are tracked.                                                                                                                                                                                                                         |
| `dataSpaceName`        | The developer name of a data space. If you omit it, the API uses the default data space.                                                                                                                                                                           |
| `campaignId`           | The ID of a Salesforce campaign.                                                                                                                                                                                                                                   |
| `description`          | A description of up to 4,000 characters.                                                                                                                                                                                                                           |

For every field, see [Email - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-send-definitions-connect?meta=createEmailSendDefinition). If the request fails, see [Troubleshoot Send Definition Errors](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md#troubleshoot-send-definition-errors).

## Step 2: Preview the Email

Preview renders the email without sending it. Use it to test combinations of content and data. Preview requires `individualId` and `attributes`. It doesn't require `to`, because no email is delivered. A complete email needs a subject and at least an HTML body or a plain-text body. These can come from the linked CMS content. If you supply the complete content inline, include `subject` and at least one of `body` or `text`.

**important:** Preview and send go to `api.salesforce.com`, not to your My Domain host. If you call the same path on your My Domain host, the request returns a `404` page that says `URL No Longer Exists`.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/email/v1/preview?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "individualId": "Individual__dlm/test-user",
    "attributes": {
      "firstName": "Alice",
      "company": "Acme Corp"
    }
  }'
```

Replace `YOUR_SEND_DEFINITION_ID` with the ID from step 1. For a test org, use `https://test.api.salesforce.com/automation/actions360` as the base URL.

A `200` response contains the rendered content under `response`.

```json
{
  "response": {
    "subject": "Welcome to Acme Corp, Alice!",
    "body": "<html>...rendered HTML...</html>",
    "text": "Welcome to Acme Corp, Alice! ...",
    "preheader": "Your account is ready"
  }
}
```

Check that the subject, HTML body, plain text, and preheader look the way you expect. If the body is empty, check that the CMS content is published and that the send definition links the email content that you intended.

## Step 3: Send to One Recipient

Use the same endpoint without `/preview`. This request delivers the email, so set `to` to an inbox that you control.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/email/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "alice@example.com",
    "individualId": "Individual__dlm/customer-001",
    "messageId": "email-welcome-001",
    "locale": "en_US",
    "attributes": {
      "firstName": "Alice",
      "message": "How are you?"
    }
  }'
```

| Field                | Required | Description                                                                                                             |
| -------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------- |
| `to`                 | Yes      | The destination email address.                                                                                          |
| `individualId`       | Yes      | The recipient's identity, used for processing and correlation.                                                          |
| `attributes`         | Yes      | The personalization values. See [Personalize the Email](#personalize-the-email).                                        |
| `messageId`          | No       | A unique ID for the message, used for idempotency and tracing. If you omit it, the service generates one.               |
| `locale`             | No       | A locale, such as `en_US`, that overrides the template's default locale for this recipient.                             |
| `sendTimeAttributes` | No       | Custom data to track with the send for engagement reporting. See [Add Send-Time Attributes](#add-send-time-attributes). |

To change the sender, add CC or BCC addresses, override the subject or body, or attach files for this recipient, see [Override Parts of the Email](#override-parts-of-the-email) and [Add Attachments](#add-attachments).

A `200` response means that the request was processed. Check the recipient's `status`, `SUCCESS` or `FAIL`, to find out whether the email was accepted for delivery. Acceptance doesn't confirm delivery. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Step 4: Send to Multiple Recipients

To send one email to many addresses, post to the `/bulk` endpoint. Pass a `recipients` array and an optional batch-level `requestId`. A bulk request can include up to 2,000 recipients. Split larger sends into batches of 2,000 or fewer. Each recipient can have its own `locale`, overrides, and attachments.

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/email/v1/bulk?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "email-welcome-batch-001",
    "recipients": [
      {
        "to": "john@example.com",
        "individualId": "Individual__dlm/user-001",
        "messageId": "email-welcome-user-001",
        "locale": "en_US",
        "attributes": {"firstName": "John"}
      },
      {
        "to": "jane@example.com",
        "individualId": "Individual__dlm/user-002",
        "messageId": "email-welcome-user-002",
        "locale": "fr_FR",
        "attributes": {"firstName": "Jane"}
      }
    ]
  }'
```

The response contains a result for each recipient, in request order. Some recipients can fail even when others succeed, so check every `recipients[].status`. See [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md).

## Personalize the Email

Pass the personalization values that the published content expects. Email supports three personalization models. Use the model that your content was built for and keep the namespaces separate.

| Model                           | When to Use It                                                                                         | How to Pass Values                                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Content variables (recommended) | The content declares its variables in `contentBody["sfdc_cms:schema"]` and reads them from `$content`. | Under `attributes.$content`.                                                                                            |
| Apex-backed content             | The content uses an Apex data provider.                                                                | Under the expression key that the provider configures, such as `"attributes": {"ApexClassName": {"field1": "value1"}}`. |
| Free-form variables             | The content uses free-form variables, such as `$firstName`.                                            | Directly under `attributes`, such as `"attributes": {"firstName": "Alice"}`.                                            |

For content variables, the `$content` key is case-sensitive, and the property names and casing must match the schema. Supply every property that the schema requires. In raw HTML email content, the Handlebars lookup looks like `{{fallback (get (get @root "$content") "firstName") "-"}}`.

The content schema doesn't describe or validate free-form values, and a free-form value doesn't fill a `$content` variable.

Other system or channel attributes, such as `$link`, can sit next to `$content` in `attributes`.

## Add Send-Time Attributes

Send-time attributes are custom data that you track at send time, such as account numbers, campaign identifiers, confirmation codes, or other business-specific metadata. Send-time attributes support engagement reporting, not personalization, so keep personalization values in `attributes`. They're available for single email sends.

Pass `sendTimeAttributes` next to `attributes` in the request body, as an object of string key-value pairs.

```json
{
  "to": "alice@example.com",
  "individualId": "Individual__dlm/customer-001",
  "messageId": "email-order-001",
  "attributes": {},
  "sendTimeAttributes": {
    "OrderId": "123",
    "CampaignName": "Welcome"
  }
}
```

The names and values must follow these rules. A request that breaks a rule returns `400`.

- A request can include up to 50 distinct names.
- A name can't be blank, start or end with whitespace, or contain `=` or `~|~`.
- A value can contain `=` but can't contain `~|~`. An empty value is ignored.

## Override Parts of the Email

These optional fields go on the recipient object, next to `attributes`, not inside it. In a bulk send, they can differ for each recipient.

| Field         | Description                                                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`     | Overrides the subject template.                                                                                                        |
| `body`        | Overrides the HTML body template.                                                                                                      |
| `text`        | Overrides the plain-text template.                                                                                                     |
| `from`        | Overrides the from address.                                                                                                            |
| `replyTo`     | Overrides the reply-to address.                                                                                                        |
| `cc`          | An array of CC email addresses.                                                                                                        |
| `bcc`         | An array of BCC email addresses, such as `["audit@example.com"]`. Other recipients don't see BCC addresses.                            |
| `ttlSeconds`  | The maximum lifetime of the email, from 1 through 86,400 seconds (24 hours). If you omit it, the service's default expiration applies. |
| `attachments` | An array of Base64-encoded files. See [Add Attachments](#add-attachments).                                                             |

## Add Attachments

You supply attachments when you send. The send definition doesn't need any attachment setup, and each recipient can have different files. Each attachment has four fields.

- `fileLocationType`: Set to `"base64"`.
- `fileLocation`: The file's bytes as a Base64 string, with no line breaks and no `data:...;base64,` prefix.
- `fileName`: The file name, such as `invoice.pdf`. The extension must match the file format.
- `contentType`: The file's MIME type. The API doesn't infer it from `fileName`, so always set it.

| File Format          | `contentType`                                                               |
| -------------------- | --------------------------------------------------------------------------- |
| PDF (`.pdf`)         | `application/pdf`                                                           |
| Calendar (`.ics`)    | `text/calendar`                                                             |
| JPEG (`.jpg`)        | `image/jpeg`                                                                |
| PNG (`.png`)         | `image/png`                                                                 |
| GIF (`.gif`)         | `image/gif`                                                                 |
| WebP (`.webp`)       | `image/webp`                                                                |
| Word (`.docx`)       | `application/vnd.openxmlformats-officedocument.wordprocessingml.document`   |
| Word (`.doc`)        | `application/msword`                                                        |
| Excel (`.xlsx`)      | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`         |
| Excel (`.xls`)       | `application/vnd.ms-excel`                                                  |
| PowerPoint (`.pptx`) | `application/vnd.openxmlformats-officedocument.presentationml.presentation` |
| PowerPoint (`.ppt`)  | `application/vnd.ms-powerpoint`                                             |
| CSV (`.csv`)         | `text/csv`                                                                  |
| Plain text (`.txt`)  | `text/plain`                                                                |
| Rich text (`.rtf`)   | `application/rtf`                                                           |
| MP4 (`.mp4`)         | `video/mp4`                                                                 |

Other MIME types, including ZIP archives, aren't supported.

This example uses `base64`, `tr`, and `jq` to encode a local `invoice.pdf` file, build the request, and send it.

```bash
base64 < invoice.pdf | tr -d '\r\n' |
  jq -Rs '{
    "to": "alice@example.com",
    "individualId": "Individual__dlm/customer-001",
    "messageId": "email-invoice-001",
    "attributes": { "firstName": "Alice" },
    "attachments": [
      {
        "fileLocationType": "base64",
        "fileLocation": .,
        "fileName": "invoice.pdf",
        "contentType": "application/pdf"
      }
    ]
  }' |
  curl -X POST "https://api.salesforce.com/automation/actions360/messaging/email/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
    -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    --data-binary @-
```

## See Also

- [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-direct-send-responses-errors.md)
- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.md)
- [Send Email Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactional-messages-on-demand-flow.md)
- _API Reference_: [Email - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=sendEmail)
- _API Reference_: [Email - Send in Bulk (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=sendBulkEmail)
- _API Reference_: [Email - Preview (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=previewEmail)
- _API Reference_: [Email - Send Definitions (Connect API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-send-definitions-connect?meta=Summary)
