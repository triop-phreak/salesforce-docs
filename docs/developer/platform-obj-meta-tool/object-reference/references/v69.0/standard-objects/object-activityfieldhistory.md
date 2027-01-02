---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c32d4507f380816e6baea27d17a3af132c9c084ecc0742c62bf6c5adc297374
title: ActivityFieldHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-activityfieldhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activityfieldhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b8ba6876a5a179646439f5383c378248d15b02b2c54ec0f111665e21ef4117a
products:
  - Salesforce Platform
---

# ActivityFieldHistory

Represents a change in a field value for a tracked object or field.

## Version

Introduced in API version 55.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, users must have ViewAllData permissions.

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the task or event that changed.

This field is a polymorphic relationship field.
- **Relationship name:** Activity
- **Relationship type:** polymorphic
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### ChangedById

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user who made the change.

This field is a relationship field.
- **Relationship name:** ChangedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ChangedDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date the field value changed.

### DataType

- **Type:** picklist
- **Properties:** Group, Restricted picklist
- **Description:** The type of the field with the changed value.
- **Possible values:**
  - **Address** — Address
  - **AnyType** — AnyType
  - **AutoNumber** — AutoNumber
  - **Base64** — Base64
  - **BitVector** — BitVector
  - **Boolean** — Boolean
  - **Content** — Content
  - **Currency** — Currency
  - **DataCategoryGroupReference** — DataCategoryGroupReference
  - **DateOnly** — DateOnly
  - **DateTime** — DateTime
  - **Division** — Division
  - **Double** — Double
  - **DynamicEnum** — DynamicEnum
  - **Email** — Email
  - **EncryptedBase64** — EncryptedBase64
  - **EncryptedText** — EncryptedText
  - **EntityId** — EntityId
  - **EnumOrId** — EnumOrId
  - **ExternalId** — ExternalId
  - **Fax** — Fax
  - **File** — File
  - **HtmlMultiLineText** — HtmlMultiLineText
  - **HtmlStringPlusClob** — HtmlStringPlusClob
  - **InetAddress** — InetAddress
  - **Json** — Json
  - **Location** — Location
  - **MultiEnum** — MultiEnum
  - **MultiLineText** — MultiLineText
  - **Namespace** — Namespace
  - **Percent** — Percent
  - **PersonName** — PersonName
  - **Phone** — Phone
  - **Raw** — Raw
  - **RecordType** — RecordType
  - **SfdcEncryptedText** — SfdcEncryptedText
  - **SimpleNamespace** — SimpleNamespace
  - **StringPlusClob** — StringPlusClob
  - **Switchable_PersonName** — Switchable_PersonName
  - **Text** — Text
  - **TimeOnly** — TimeOnly
  - **Url** — Url
  - **YearQuarter** — YearQuarter

### FieldName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the field changed.

### IsDataAvailable

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Description:** Indicates whether valid data is available in the old and new value fields. This field is `false` if, for example, the fields are encrypted or the changed values are too large, such as for Description field types.

The default value is `false`.
- **Default value:** false

### NewValueDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Description:** The new value for date type fields.

### NewValueNumber

- **Type:** double
- **Properties:** Nillable
- **Description:** The new value for number type fields.

### NewValueText

- **Type:** string
- **Properties:** Nillable
- **Description:** The new value for all other field types that are not a date or number type.

### OldValueDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Description:** Old value for date type fields.

### OldValueNumber

- **Type:** double
- **Properties:** Nillable
- **Description:** Old value for number type fields.

### OldValueText

- **Type:** string
- **Properties:** Nillable
- **Description:** The old value for all other field types that are not a date or number type.

### Operation

- **Type:** picklist
- **Properties:** Group, Restricted picklist
- **Description:** The operation of the field value change.
- **Possible values:**
  - **delete** — delete
  - **update** — update

## Indexed Fields

When you're querying ActivityFieldHistory with SOQL, you must specify indexed fields in the `WHERE` clause filter starting from the first field defined in the index. If you specify a partial list of indexed fields, don't leave any gaps between indexed fields after the first field. Here are the indexed fields for ActivityFieldHistory, listed from first to last in the index order.

1. `ActivityId`

2. `ChangedDate`

3. `ChangedById`

4. `FieldName`

5. `ActivityFieldChange`

For example, this SOQL query succeeds because the first three indexed fields are in the `WHERE` clause.

```
SELECT ActivityId, OldValueText, NewValueText, FieldName, ChangedDate
FROM ActivityFieldHistory
WHERE ActivityId = 'SomeId' AND ChangedDate >= :startDate AND ChangedDate <= :endDate
ORDER BY ChangedDate
```

If you remove the `ActivityId` field from the `WHERE` clause, the query fails.

```
SELECT ActivityId, OldValueText, NewValueText, FieldName, ChangedDate
FROM ActivityFieldHistory
WHERE ChangedDate >= :startDate AND ChangedDate <= :endDate
ORDER BY ChangedDate
```

