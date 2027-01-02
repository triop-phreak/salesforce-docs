---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab58ff896d021e26b1b66667d04622077d406431614ae390b3884f5ee8c99017
title: LifeSciConfigFieldValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/tooling-api-objects-lifesciconfigfieldvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/tooling-api-objects-lifesciconfigfieldvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83e7975a19ea51a59c27bd4531d9c1db917d184578967401312073a7698dd92a
products:
  - Life Sciences
---

# LifeSciConfigFieldValue

Represents a field value for a Life Sciences configuration record. This object is a child of LifeSciConfigRecord.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DataType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The data type of the field.
- **Possible values**:

  - `BOOLEAN`
  - `DATE`
  - `DATETIME`
  - `FIELD`
  - `INTEGER`
  - `LONGTEXT`
  - `MULTIPICKLIST`
  - `NUMBER`
  - `OBJECT`
  - `PHONE`
  - `PICKLIST`
  - `RECORDREFERENCE`
  - `TEXT`
  - `URL`

### DateTimeValue

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time value for the field.

### DateValue

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date value for the field.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

{% include "../../../shared/partials/resource-set-unique-developername.md" %}

### FieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The name of the field.

### FieldValue

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The field reference value for the field.

### HasBooleanValue

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the Boolean value of the field is `true` or `false`.
- **Default value**: `false`

### IntegerValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The integer value for the field.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the LifeSciConfigFieldValue.

### LifeSciConfigRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The configuration record associated with the field value.

  This field is a relationship field.

- **Relationship Name**: LifeSciConfigRecord
- **Refers To**: LifeSciConfigRecord

### LongTextValue

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The long text value for the field.

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The label for the configuration category. In the UI, this field is **Label**.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. The prefix is limited to a maximum of 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation. Replace `NAMESPACE_PREFIX` with the namespace prefix, and replace `COMPONENT_NAME` with the component name.

### NumberValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number value for the field.

### ObjectValue

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The object reference value for the field.

### PhoneValue

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The phone value for the field.

### PicklistValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The picklist value for the field.

### TextValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The text value for the field.

### UrlValue

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL value for the field.
