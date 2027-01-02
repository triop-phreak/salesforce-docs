---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88131131a2778f626f2111676f73cf3e1b7ee2a4d5a35008075eecdbcce0d2fd
title: ConsentTemplateBasicFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consenttemplatebasicfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplatebasicfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 311f871b4ff11131db77a961171605363efafe2e0c5f49dd9e69015bb8b80649
products:
  - Salesforce Platform
---

# ConsentTemplateBasicFilter

Represents a basic filter condition applied to a consent template, including the field type, operator, and filter value used to evaluate or match consent template records.

## Fields

### fieldType

- **Type:** string
- **Required:** Yes
- **Description:** The type of field on the consent template that this filter evaluates.

### filterValue

- **Type:** string
- **Required:** Yes
- **Description:** The value against which the specified field is compared when this filter is applied.

### operator

- **Type:** ConsentTemplateFilterOperator (enumeration of type string)
- **Required:** Yes
- **Description:** The comparison operator that determines how the field value is evaluated against the filterValue.

## ConsentTemplateFilterOperator Type

Represents a filter operator used within a consent template to define criteria for filtering consent-related data.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentTemplateBasicFilter.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentTemplateBasicFilter xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentTemplateBasicFilter</fullName>
    <fieldType>FieldType</fieldType>
    <filterValue>FilterValue</filterValue>
</ConsentTemplateBasicFilter>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentTemplateBasicFilter</name>
    </types>
    <version>XX.0</version>
</Package>
```

