---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0fd0d4807c072cf8cc31e298bd6f4becab60b177ce7985e6516cf9b9495a8c8
title: ActionPlanTemplateItemValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplantemplateitemvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplateitemvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c272c9146c6f2af865dcc13341cd0a95cfb9f978401654c13250b9228633ff4
products:
  - Life Sciences
---

# ActionPlanTemplateItemValue

Standard and custom fields extend the standard ActionPlanTemplateItemValue object to represent the value associated with an action plan template item.

The ActionPlanTemplateItemValue object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlanTemplateItemValue object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the compliance program cycle.

  This field is a relationship field.

- **Relationship Name**: ActionPlanTemplateItem
- **Relationship Type**: Master-detail
- **Refers To**: ActionPlanTemplateItem (the master object)

### ItemEntityFieldName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The name of the field on the action plan template item that this value is for. Specifies the combination of Item Entity Type and Name field values.
- **Possible values**:

  - `PrvdEngmtComplianceCycle.DurationInDays`—Duration In Days

### ItemEntityType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The type of action plan template item.
- **Possible values**:

  - `PrvdEngmtComplianceCycle`—Provider Engagement Compliance Cycle

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of this record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### ValueLiteral

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The duration of the compliance program cycle in days.

**See Also**

- [_Key Account Management_: ActionPlanTemplateItemValue](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplateitemvalue-kam.md)
