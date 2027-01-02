---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5baa99ebb0723c7f4411b7b41e116a179ebc6e4043ca299cf5a3b2073fed15d
title: ConsentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consenttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3dfdc8f768a574c06128722ed8ad771b3fe603e71fd6a803f5eb105784f375f
products:
  - Salesforce Platform
---
# ConsentTemplate

Represents a template that defines a consent configuration, including its active status, type classification, filter groups, and field-level filters.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### filterGroups

- **Type:** [ConsentTemplateFilterGroup[]](#consenttemplatefiltergroup-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateFilterGroup components that define logical groupings of filter criteria applied to the consent template. Multiple entries are allowed.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectFieldFilters

- **Type:** [ConsentTemplateObjectFieldFilter[]](#consenttemplateobjectfieldfilter-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateObjectFieldFilter components that specify field-level filtering conditions on objects associated with the consent template. Multiple entries are allowed.

### type

- **Type:** ConsentTemplateType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the classification of the consent template.

## ConsentTemplateBasicFilter Type

Represents a basic filter condition applied to a consent template, including the field type, operator, and filter value used to evaluate or match consent template records.

### Fields

#### fieldType

- **Type:** string
- **Required:** Yes
- **Description:** The type of field on the consent template that this filter evaluates.

#### filterValue

- **Type:** string
- **Required:** Yes
- **Description:** The value against which the specified field is compared when this filter is applied.

#### operator

- **Type:** ConsentTemplateFilterOperator (enumeration of type string)
- **Required:** Yes
- **Description:** The comparison operator that determines how the field value is evaluated against the filterValue.

## ConsentTemplateContactPointFilter Type

Represents a filter that associates a consent template with a specific contact point type, used to restrict or define the applicable contact point types for a given consent template.

### Fields

#### type

- **Type:** ContactPointEntityType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the category of contact point to which this filter applies, such as email, phone, or address, as defined by the ContactPointEntityType enumeration.

## ConsentTemplateFilterGroup Type

Represents a grouping of filter criteria applied to a consent template, including basic filters and contact point filters.

### Fields

#### basicFilters

- **Type:** [ConsentTemplateBasicFilter[]](#consenttemplatebasicfilter-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateBasicFilter components that define the basic filtering criteria applied within this filter group. Multiple entries are allowed.

#### contactPointFilters

- **Type:** [ConsentTemplateContactPointFilter[]](#consenttemplatecontactpointfilter-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateContactPointFilter components that define contact point-specific filtering criteria applied within this filter group. Multiple entries are allowed.

## ConsentTemplateFilterOperator Type

Represents a filter operator used within a consent template to define criteria for filtering consent-related data.

## ConsentTemplateObjectFieldFilter Type

Represents a filter that associates a specific field with an object within a consent template.

### Fields

#### fieldRef

- **Type:** string
- **Required:** No
- **Description:** The API name of the field on the referenced object that this filter applies to within the consent template.

#### objectRef

- **Type:** string
- **Required:** No
- **Description:** The API name of the object that this filter targets within the consent template.

## ConsentTemplateType Type

Represents the classification of a consent template record.

## ContactPointEntityType Type

Represents the classification of a contact point, such as email, phone, or address.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentTemplate.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentTemplate</fullName>
    <!-- <description>Description</description> -->
    <isActive>false</isActive>
    <label>Label</label>
</ConsentTemplate>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentTemplate</name>
    </types>
    <version>XX.0</version>
</Package>
```

