---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfd224606039e3a98cfd32406fa026b10dd85f5f4583be4409f64184f6dd1819
title: FieldMappingConfigItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-fieldmappingconfigitem.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-fieldmappingconfigitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 983f2fcbdb4735a86937a92ec0eef483c6e65dbee1751b861d318864d5eac99e
products:
  - Nonprofit
---

# FieldMappingConfigItem

Represents the fields mapped between a defined source object and the destination object and fields. This object is available in API version 63.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### DestinationFieldId

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The ID of the destination field for the field mapping configuration.

### DestinationObjectId

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The ID of the destination object for the field mapping configuration.

### FieldMappingConfigId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent field mapping configuration associated with the field mapping configuration item.

  This field is a relationship field.

- **Relationship Name**: FieldMappingConfig
- **Relationship Type**: Master-detail
- **Refers To**: FieldMappingConfig (the master object)

### IsActive

- **Type** : boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description** : Indicates whether this field mapping configuration item is active.

### IsOverriddenByNull

- **Type** : boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a null value overrides the mapped field value.

### Sequence

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The order number of the field relative to other fields, determining the sequence in which fields are displayed within a custom user interface.

### SourceFieldId

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The ID of the source field for the field mapping configuration.

### SyncBehaviour

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies how to choose a value when this field mapping is synchronized.
- **Possible values**:

  - `CRM`
  - `MessagingSubscriber`
  - `MostRecent`
