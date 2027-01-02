---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3edb1a8c2eae33274d6598a57d5cc0fb383ac73ba796545d09c78c8454947d06
title: ConsentTemplateFilterGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consenttemplatefiltergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplatefiltergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d20318c2bfddc2ae7634a59dbd73fd2480df2362f1f99c4ff129acdb3947dd4
products:
  - Salesforce Platform
---

# ConsentTemplateFilterGroup

Represents a grouping of filter criteria applied to a consent template, including basic filters and contact point filters.

## Fields

### basicFilters

- **Type:** [ConsentTemplateBasicFilter[]](#consenttemplatebasicfilter-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateBasicFilter components that define the basic filtering criteria applied within this filter group. Multiple entries are allowed.

### contactPointFilters

- **Type:** [ConsentTemplateContactPointFilter[]](#consenttemplatecontactpointfilter-type)
- **Required:** No
- **Description:** Represents one or more ConsentTemplateContactPointFilter components that define contact point-specific filtering criteria applied within this filter group. Multiple entries are allowed.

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

## ConsentTemplateFilterOperator Type

Represents a filter operator used within a consent template to define criteria for filtering consent-related data.

## ContactPointEntityType Type

Represents the classification of a contact point, such as email, phone, or address.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentTemplateFilterGroup.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentTemplateFilterGroup xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentTemplateFilterGroup</fullName>
</ConsentTemplateFilterGroup>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentTemplateFilterGroup</name>
    </types>
    <version>XX.0</version>
</Package>
```

