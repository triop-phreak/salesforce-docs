---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f1433ad0ee0d5781628e14ce57b93b399ad533eea06f22ae69372a9482ea270
title: ConsentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-consenttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cb31c894f6d37e3de058c43b870d6620b0fe548e6e521159190c739b72bf30b
products:
  - Salesforce Platform
---

# ConsentTemplate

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

### type

- **Type:** ConsentTemplateType (enumeration of type string)
- **Required:** Yes

## ConsentTemplateBasicFilter Type

### Fields

#### fieldType

- **Type:** string
- **Required:** Yes

#### filterValue

- **Type:** string
- **Required:** Yes

#### operator

- **Type:** ConsentTemplateFilterOperator (enumeration of type string)
- **Required:** Yes

## ConsentTemplateContactPointFilter Type

### Fields

#### type

- **Type:** ContactPointEntityType (enumeration of type string)
- **Required:** Yes

## ConsentTemplateFilterGroup Type

### Fields

#### basicFilters

- **Type:** [ConsentTemplateBasicFilter[]](#consenttemplatebasicfilter-type)
- **Required:** No

#### contactPointFilters

- **Type:** [ConsentTemplateContactPointFilter[]](#consenttemplatecontactpointfilter-type)
- **Required:** No

## ConsentTemplateObjectFieldFilter Type

### Fields

#### fieldRef

- **Type:** string
- **Required:** No

#### objectRef

- **Type:** string
- **Required:** No

