---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 123e764c709edcb20887c77602bf15c4c45cebb781f0420c130f7ea20775342a
title: Prepare Assessment Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_prepare_assessment_task.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_prepare_assessment_task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd041834b1ab373ed98320d02b0327ff444fa01c07e87d8f1be8f4dcc3a8e84
products:
  - Consumer Goods
---
# Prepare Assessment Task

Prepares (generates, updates, and cancels) assessment tasks for a single assessment task definition.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/prepare-assessment-task` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Prepare Assessment Task Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_prepare_assessment_task_input.md)

## Response Body for POST

[Prepare Assessment Task](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_prepare_assessment_task_output.md)
