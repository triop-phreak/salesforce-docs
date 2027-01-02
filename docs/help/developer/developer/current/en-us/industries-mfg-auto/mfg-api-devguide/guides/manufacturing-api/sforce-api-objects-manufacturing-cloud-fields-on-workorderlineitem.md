---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb33b5a7c28e7ea33abc87dc5f35f4cab6bd0377eb9531611192608389bd763b
title: Manufacturing Cloud Fields on WorkOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-manufacturing-cloud-fields-on-workorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-manufacturing-cloud-fields-on-workorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ff21fb8d30812db9e61d48e57487ccf7dcce56eb76d1a8b14dc9108e4d91094
products:
  - Manufacturing
---

# Manufacturing Cloud Fields on WorkOrderLineItem

Represents a subtask on a work order in field service.  This object is available in API version 36.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Work orders or Field Service must be enabled.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: WorkOrderLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitem.htm)

## Fields

### ProcessType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the process type of the work order.
-   **Possible values**:

    -   `DepotRepair`

## Usage

A work order line item is a child record of a work order. It represents a specific subtask on a work order.

