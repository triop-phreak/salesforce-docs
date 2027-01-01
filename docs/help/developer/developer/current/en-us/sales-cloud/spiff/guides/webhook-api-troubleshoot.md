---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a9cbc692e9622373b480ce37426b275e5d8581ed096626de7cb27f343200f5a
title: Troubleshoot Salesforce Spiff Webhook API Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/spiff/guides/webhook-api-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/sales/spiff/guide/webhook-api-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ed4fd5c92cec9323ebdcb6da0a7a1f7ba78464bffdcbb5f86952c23df5c3255
products:
  - Salesforce Spiff
---
# Troubleshoot Salesforce Spiff Webhook API Requests

Troubleshoot common Salesforce Spiff Webhook API errors, including invalid connector IDs, mapping IDs, and empty records after a 200 response.

For setup steps, see [Get Started with Salesforce Spiff Webhook API](https://developer.salesforce.com/docs/sales/spiff/guide/webhook-api-get-started.md).

## Valid Endpoint URLs

These URL formats are valid.

- Test the webhook: `https://SUBDOMAIN.spiff.com/_webhook/connector/CONNECTOR_ID/test`
- Upsert or delete one record: `https://SUBDOMAIN.spiff.com/_webhook/mapping/MAPPING_ID`
- Upsert or delete multiple records: `https://SUBDOMAIN.spiff.com/_webhook/mapping/MAPPING_ID/bulk`

Before you send a test request, complete the webhook and mapping setup in [Set Up a Third-Party Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party_setup.htm&type=5). The test endpoint returns an error if the webhook has no mappings.

## Common Error Responses

| HTTP status | Message                             | Cause                                                                   |
| ----------- | ----------------------------------- | ----------------------------------------------------------------------- |
| `404`       | `No such connector`                 | The connector ID in the URL doesn't match a webhook connector in Spiff. |
| `400`       | `Invalid mapping id`                | The mapping ID in the URL doesn't match a webhook mapping in Spiff.     |
| `404`       | `Page not found`                    | The endpoint path is incorrect.                                         |
| `401`       | `Could not validate HMAC Signature` | The HMAC-SHA256 signature is invalid.                                   |

## Troubleshoot Empty Records After a 200 Response

A 200 response confirms that Spiff received the request. It doesn't confirm that records were created or updated.

If records are missing or fields are empty after a 200 response:

1. Confirm that each record in the request body includes `external_id`. `external_id` is the record's primary key. Don't use a different key name, such as `KEY`.
2. Confirm that every field name in the payload matches a connector field that you configured in Spiff.

**See Also**

- _Salesforce Help_: [Set Up a Third-Party Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party_setup.htm&type=5)
- _Trailhead_: [Deliver Smarter Incentives with Salesforce Spiff](https://trailhead.salesforce.com/content/learn/trails/deliver-smarter-incentives-with-salesforce-spiff)
