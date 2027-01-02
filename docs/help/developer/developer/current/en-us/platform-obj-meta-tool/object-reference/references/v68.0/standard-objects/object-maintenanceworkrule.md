---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d334e8fd806ce064af917f140a9e4af12621b23ad05963d282c9bd54e9057c78
title: MaintenanceWorkRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-maintenanceworkrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceworkrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fc89ae66e95a490e3ce403e0e7ba1c8358fa51fea9ca5fa11a2268d824f7f27
products:
  - Salesforce Platform
---
# MaintenanceWorkRule

Represents the recurrence pattern for a maintenance record.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DoesFloatingAdjustment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of this maintenance work rule.

### NextSuggestedMaintenanceDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The next date on which this rule will generate maintenance items.

### ParentMaintenancePlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The maintenance plan associated with the maintenance work rule.
- **Relationship name:** ParentMaintenancePlan
- **Relationship type:** relationship
- **Refers to:** [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html)

### ParentMaintenanceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maintenance record this work rule applies to.
- **Relationship name:** ParentMaintenanceRecord
- **Relationship type:** relationship
- **Refers to:** [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html)

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** ID of the recordset filter criteria associated with this maintenance work rule.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### RecurrencePattern

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The RRULE that defines the pattern of recurrence for this work order rule.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The sort order that applies to this work order rule.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The title of this work order rule.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The type of maintenance work rule. Available values are:

Available in API version 52.0 and later.
- **Possible values:**
  - **Criteria-based** — Criteria-based
  - **Calendar-based** — Calendar-based

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the work type that this work order rule generates.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MaintenanceWorkRuleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [MaintenanceWorkRuleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MaintenanceWorkRuleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MaintenanceWorkRuleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MaintenanceWorkRuleShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

