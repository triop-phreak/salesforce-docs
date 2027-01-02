---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2550f3da410277e2d93e8bd4acb05b5c6a368ae34e322f625123c769bd05211
title: Reorganize Visit Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_reorganize_visit_distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_reorganize_visit_distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4565f65df93f3ce5eafd0fe99afa8431465058ca4068fe478c5878f144e3ba
products:
  - Consumer Goods
---
# Reorganize Visit Distribution

Reorganizes visit distribution relevance for the specified accounts under the specified internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/reorganize-visit-distribution` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Reorganize Visit Distribution Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_reorganize_visit_distribution_input.md)

## Response Body for POST

[Reorganize Visit Distribution](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_reorganize_visit_distribution_output.md)
