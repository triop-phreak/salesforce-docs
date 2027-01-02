---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db334e3b2d5a142bf472d613cb4e45bfed070210905220cf434c964dae2e7cbb
title: Flatten Account Internal Organization Unit Hierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_flatten_account_iou_hierarchy.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_flatten_account_iou_hierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595dc7e91989abd72584464394c9408c528376bbc182bae0506bd30a37bbc82a
products:
  - Consumer Goods
---
# Flatten Account Internal Organization Unit Hierarchy

Flattens the account hierarchies of the specified accounts under the specified internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/flatten-account-iou-hierarchy` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Flatten Account Internal Organization Unit Hierarchy Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_flatten_account_iou_hierarchy_input.md)

## Response Body for POST

[Flatten Account IOU Hierarchy](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_flatten_account_iou_hierarchy_output.md)
