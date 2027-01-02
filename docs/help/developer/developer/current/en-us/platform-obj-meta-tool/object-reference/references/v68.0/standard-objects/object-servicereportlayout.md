---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f70487812a0c2c2c421fcec00bf6336664b748d9f6c107ed0a11199b8bbb478e
title: ServiceReportLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicereportlayout.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicereportlayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5245c9fdb3935d01dc1476c3b23b3c0c5bc176c94b3af518a13116bb1d69496a
products:
  - Salesforce Platform
---
# ServiceReportLayout

Represents a service report template in field service.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled. All users with Field Service Standard user permission can view the ServiceReportLayout object via the API.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name of the service report template.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FlowDefinition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0

### FlowVersion

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language that the service report template uses.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the service report template. For example, Maintenance Report Template.

### ParentSummaryLayoutId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ParentSummaryLayout
- **Relationship type:** relationship
- **Refers to:** SummaryLayout

### SummaryLayoutId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** SummaryLayout
- **Relationship type:** relationship
- **Refers to:** SummaryLayout

### TemplateType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** The type of the service report template.

The default value is `ServiceReport`.
- **Possible values:**
  - **DigitalForm** — DigitalForm
  - **ServiceReport** — ServiceReport (default)
- **Default value:** ServiceReport

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceReportLayoutChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

