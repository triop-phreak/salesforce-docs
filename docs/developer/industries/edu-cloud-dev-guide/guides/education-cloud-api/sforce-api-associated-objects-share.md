---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48f64ee2a29e07e43ddcfcdaf0dc266c32fc1fffa96d87cf6efc21398f9ffc78
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7633988860daa8e201ca27dd57ceed10b9f39bc20893ed9805e479a8cbf24e81
products:
  - Education
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed.
- **Possible values**:

  - `All` (owner)
  - `Edit` (read/write)
  - `Read` (read only)

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- AssessmentIndicatorDefinitionShare
- AssessmentTaskShare
- AssessmentTaskDefinitionShare
- AssortmentShare
- OtherComponentTask
- PromotionShare
- RetailLocationGroupShare
- RetailStoreShare
- RetailStoreKpiShare
- StoreProductShare
- VisitShare
