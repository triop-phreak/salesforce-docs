---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb4fea9bb5402727eb0ebe0d09c40d8147f838a585ebb34553a5e05f3e95a6b7
title: Reorganize Order Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_reorganize_order_distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_reorganize_order_distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 903f92f44d15f837c01122673c2f1f815e3800b1cc48c81555f2e8e107901f5c
products:
  - Consumer Goods
---
# Reorganize Order Distribution

Reorganizes order distribution relevance for the specified accounts under the specified internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/reorganize-order-distribution` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Reorganize Order Distribution Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_reorganize_order_distribution_input.md)

## Response Body for POST

[Reorganize Order Distribution](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_reorganize_order_distribution_output.md)
