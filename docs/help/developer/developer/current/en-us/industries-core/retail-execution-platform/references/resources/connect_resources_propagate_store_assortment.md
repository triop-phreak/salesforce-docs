---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81287ab464641e2198651a251a4f93c894e864b1fc46d4dc39f23359b39765c3
title: Propagate Store Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_propagate_store_assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_propagate_store_assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c20cdbd3e7e07e7dfc2c2f983af834efd1f2dcb181e661f5b5db8dcea001e362
products:
  - Consumer Goods
---
# Propagate Store Assortment

Propagates store assortments to the specified accounts under the specified internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/propagate-store-assortment` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Propagate Store Assortment Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_propagate_store_assortment_input.md)

## Response Body for POST

[Propagate Store Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_propagate_store_assortment_output.md)
