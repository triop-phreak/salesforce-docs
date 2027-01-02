---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c1c9c50813395116aa8bcc04828a0cab6fddbce0d296f2f2175eca1a5db2e41
title: Propagate Promotion Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_propagate_promotion_channels.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_propagate_promotion_channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e53ac972f58139c859d0c5aec30b12aa3e78bc65d48ee149eeca35101052600
products:
  - Consumer Goods
---
# Propagate Promotion Channels

Propagates the specified promotion's channels to store-level promotion channels.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/propagate-promotion-channels` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Propagate Promotion Channels Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_propagate_promotion_channels_input.md)

## Response Body for POST

[Propagate Promotion Channels](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_propagate_promotion_channels_output.md)
