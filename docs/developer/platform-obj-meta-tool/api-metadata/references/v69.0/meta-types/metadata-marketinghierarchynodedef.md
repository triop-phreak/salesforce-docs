---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7339e4cf86d6c87ad7a027c9758f8ca795e0326201a8c6dcf7b7ee906a24d640
title: MarketingHierarchyNodeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-marketinghierarchynodedef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchynodedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25863b1acdb0f02772cb01df9578884e22743b35d87e084732f2e40e3b7156a5
products:
  - Salesforce Platform
---
# MarketingHierarchyNodeDef

Represents a node definition within a marketing hierarchy, specifying the associated object type, display label, sequence order, and active status for each level in the hierarchy.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### associatedObjectType

- **Type:** string
- **Required:** No
- **Description:** The API name of the object type associated with this hierarchy node definition.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### sequence

- **Type:** int
- **Required:** Yes
- **Description:** The numeric position of this node within the hierarchy, used to determine the ordering of nodes relative to one another.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyMarketingHierarchyNodeDef.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<MarketingHierarchyNodeDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyMarketingHierarchyNodeDef</fullName>
    <!-- <associatedObjectType>AssociatedObjectType</associatedObjectType> -->
    <!-- <description>Description</description> -->
    <isActive>false</isActive>
    <label>Label</label>
    <sequence>0</sequence>
</MarketingHierarchyNodeDef>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MarketingHierarchyNodeDef</name>
    </types>
    <version>XX.0</version>
</Package>
```

