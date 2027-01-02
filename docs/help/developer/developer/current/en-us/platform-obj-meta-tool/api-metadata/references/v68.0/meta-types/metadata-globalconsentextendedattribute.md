---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8499a950c52e9305c13b228f5a4306d80ba4ef9a2e25774da93dd52bc211d6a7
title: GlobalConsentExtendedAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-globalconsentextendedattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-globalconsentextendedattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215c578b319be7f9ed0e7d426b4d481a95c38bb5eae304dff3dabbf85b2f70c9
products:
  - Salesforce Platform
---
# GlobalConsentExtendedAttribute

Represents a custom attribute for a global consent record, including its type, field type, display label, and optional picklist values.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### attributeType

- **Type:** ExtendedAttributeType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the classification of the extended attribute within the consent component, defined in the ExtendedAttributeType enumeration.

### fieldType

- **Type:** ExtendedFieldType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the data input type for the extended attribute field, defined in the ExtendedFieldType enumeration.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### picklistValues

- **Type:** string
- **Required:** No
- **Description:** Specifies the picklist options for the extended attribute.

## ExtendedAttributeType Type

Represents the type of an extended attribute.

## ExtendedFieldType Type

Represents the data input type of an extended attribute field.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyGlobalConsentExtendedAttribute.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<GlobalConsentExtendedAttribute xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyGlobalConsentExtendedAttribute</fullName>
    <label>Label</label>
    <!-- <picklistValues>PicklistValues</picklistValues> -->
</GlobalConsentExtendedAttribute>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>GlobalConsentExtendedAttribute</name>
    </types>
    <version>XX.0</version>
</Package>
```

