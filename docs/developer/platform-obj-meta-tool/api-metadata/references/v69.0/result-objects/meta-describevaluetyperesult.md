---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db7db8a4efce6e3fc88bf33ef3977c85ead485a5cc19ce7d2e9c768cc01f56d
title: DescribeValueTypeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-describevaluetyperesult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-describevaluetyperesult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b257be4aee5d35b1ba497679e5841fe81e744a9269c05139a9ef139110e65130
products:
  - Salesforce Platform
---

# DescribeValueTypeResult

Contains information about a value type that’s useful for developers working with declarative metadata.

The [describeValueType()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describevaluetype.md) call returns a DescribeValueTypeResult object.

Each DescribeValueTypeResult object has these properties.

## Fields

### apiCreatable

- **Type**: boolean
- **Description**: Indicates whether this value type can be created through the [createMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.md) call (`true`) or not (`false`). This field is available in API version 36.0 and later.

### apiDeletable

- **Type**: boolean
- **Description**: Indicates whether this value type can be created through the [deleteMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-deletemetadata.md) call (`true`) or not (`false`). This field is available in API version 36.0 and later.

### apiReadable

- **Type**: boolean
- **Description**: Indicates whether this value type can be created through the [readMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-readmetadata.md) call (`true`) or not (`false`). This field is available in API version 36.0 and later.

### apiUpdatable

- **Type**: boolean
- **Description**: Indicates whether this value type can be created through the [updateMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-updatemetadata.md) call (`true`) or not (`false`). This field is available in API version 36.0 and later.

### parentField

- **Type**: [ValueTypeField](#valuetypefield)
- **Description**: Information about the parent of this value type. Parent field information is useful for metadata types that are specified with the parent in their name, such as custom fields, email templates, workflow rules, and reports. For example, the full name of a custom field includes the sObject that contains it (for example, `Account.field1__c`). Similarly, the full name of an email template includes the folder where the template is stored (for example, `MyFolder/EmailTemplate1`). If the value type has no parent, this field is null.

  This field is available in API version 36.0 and later.

### valueTypeFields

- **Type**: [ValueTypeField](#valuetypefield)[]
- **Description**: One or more metadata components and their attributes.

## ValueTypeField

This object is returned as part of the DescribeValueTypeResult and represents the metadata for one field. Each ValueTypeField

### fields

- **Type**: ValueTypeField
- **Description**: The `ValueTypeField` object for the next field, if any.

### foreignKeyDomain

- **Type**: string
- **Description**: If `isForeignKey` is `True`, `foreignKeyDomain` is the type of object, such as Account or Opportunity.

### isForeignKey

- **Type**: boolean
- **Description**: `True` if the field is a foreign key. That means this field is the primary key in a different database table.

### isNameField

- **Type**: boolean
- **Description**: `True` if this value type field is a `fullName` field; otherwise `False`.

### minOccurs

- **Type**: int
- **Description**: 1 if this field is required, 0 otherwise.

### name

- **Type**: string
- **Description**: The name of this value type field. The name is null for parent fields.

### picklistValues

- **Type**: [PicklistEntry](#picklistentry)[]
- **Description**: The individual picklist values if the field is a picklist.

### soapType

- **Type**: string
- **Description**: The data type of the field, such as boolean or double.

### valueRequired

- **Type**: boolean
- **Description**: Required. Indicates whether this value type field must have a value (`true`) or can be null (`false`).

## PicklistEntry

This object is returned as part of the DescribeValueTypeResult and represents the metadata for one picklist value. Each PicklistEntry has these properties.

### active

- **Type**: boolean
- **Description**: `True` if the picklist value is active and displayed in the drop-down list for the picklist field in the user interface. `False` if the picklist value is inactive.

### defaultValue

- **Type**: boolean
- **Description**: `True` if the picklist value is a default value, otherwise, `False`.

### label

- **Type**: string
- **Description**: Display name of this item in the picklist.

### validFor

- **Type**: string

### value

- **Type**: string
- **Description**: Value of this item in the picklist.
