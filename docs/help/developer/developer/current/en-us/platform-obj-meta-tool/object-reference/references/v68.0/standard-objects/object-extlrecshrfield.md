---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36030200b629579cbca52f5c54de433e8e83d74a3644ad65d6163d102bb5402
title: ExtlRecShrField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extlrecshrfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41e61959db3a93cb2674b462cb9887fc3566be68de9736d07eab713a8056d336
products:
  - Salesforce Platform
---
# ExtlRecShrField

Represents an imported, exported, or updated external record share field for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ConctExtlFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ConctExtlField
- **Relationship type:** relationship
- **Refers to:** CustomFieldDefinition

### ExtlRecShrObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the ExtlRecShrObject record.

This field is a relationship field.
- **Relationship name:** ExtlRecShrObject
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrObject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrobject.html)

### FieldDefaultValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Default value of the field.

### FieldSetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Set of fields associated with this record.
- **Possible values:**
  - **ExportedFields** — ExportedFields
  - **ImportedFields** — ImportedFields
  - **InternalFields** — InternalFields

### IsFieldNillable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this field can be set to null (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### SendFieldUpdates

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether updates are tracked for this field, sent to the connected org, and stored in the ExtlRecShrLead or ExlRecShrOpportunity objects (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### SharedFieldDevName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Developer name of the field.

### SharedFieldLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Label of the field.

### SharedFieldLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Maximum length of the field.

### SharedFieldType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Field type of the imported, exported, or updated field.
- **Possible values:**
  - **Address** — Address
  - **Boolean** — Boolean
  - **Currency** — Currency
  - **DateOnly** — DateOnly
  - **DateTime** — DateTime
  - **Double** — Double
  - **DynamicEnum** — DynamicEnum
  - **Email** — Email
  - **EntityId** — EntityId
  - **EnumOrId** — EnumOrId
  - **Fax** — Fax
  - **Integer** — Integer
  - **MultiLineText** — MultiLineText
  - **Percent** — Percent
  - **Phone** — Phone
  - **StaticEnum** — StaticEnum
  - **Text** — Text
  - **Url** — Url

