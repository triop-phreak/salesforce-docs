---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e8c0970c56763946f4e99d5c9c009e368ae7350407c7bd62f7247c978221c5b
title: Batch Processing APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/cg_re_connect_apis_batch_processing.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/cg_re_connect_apis_batch_processing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47c728fd88e6b61c7eb11b526d0d4234fb91177d51997c083c6f85743136fa5a
products:
  - Consumer Goods
---
# Batch Processing APIs

Use these APIs through an Apex batch to run operations at scale. The batch selects the records to process and calls the API for one or multiple records.

## Access Rules

To use these APIs, you need the Retail Execution Data Processing permission set license (RetailExecutionDataProcPsl). You also need Create, Edit, or Delete permission, as applicable, on the objects that each API writes to.

## API Limits

These APIs have the following limits.

| API | Limits |
|---|---|
| Flatten Account Internal Organization Unit Hierarchy | You can specify up to 2,000 account IDs per call. |
| Prepare Assessment Task | You can specify 1 assessment task definition ID per call. You can create, update, or delete up to 10,000 assessment tasks per execution. |
| Propagate Promotion Channels | You can specify 1 promotion ID per call. You can create, update, or delete up to 10,000 promotion channels per execution. |
| Propagate Store Assortment | You can specify up to 2,000 account IDs per call. |
| Reorganize Order Distribution | You can specify up to 2,000 account IDs per call. |
| Reorganize Visit Distribution | You can specify up to 2,000 account IDs per call. |

## APIs

-   **[Flatten Account Internal Organization Unit Hierarchy](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_flatten_account_iou_hierarchy.md)**  
Flattens the account hierarchies of the specified accounts under the specified internal organization unit.
-   **[Materialize Account Team Member Periods](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_materialize_acct_team_member_periods.md)**  
Recalculates AccountTeamMemberPeriod records based on the specified territory's user and account memberships for a specified internal organization unit.
-   **[Prepare Assessment Task](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_prepare_assessment_task.md)**  
Prepares (generates, updates, and cancels) assessment tasks for a single assessment task definition.
-   **[Propagate Promotion Channels](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_propagate_promotion_channels.md)**  
Propagates the specified promotion's channels to store-level promotion channels.
-   **[Propagate Store Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_propagate_store_assortment.md)**  
Propagates store assortments to the specified accounts under the specified internal organization unit.
-   **[Reorganize Order Distribution](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_reorganize_order_distribution.md)**  
Reorganizes order distribution relevance for the specified accounts under the specified internal organization unit.
-   **[Reorganize Visit Distribution](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/resources/connect_resources_reorganize_visit_distribution.md)**  
Reorganizes visit distribution relevance for the specified accounts under the specified internal organization unit.
