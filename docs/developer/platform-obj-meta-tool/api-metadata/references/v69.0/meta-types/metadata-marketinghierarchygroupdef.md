---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d5fc145e0be948f323f98ec0b81fb6176f1c9a7dea2c1f62630efc813cdd547
title: MarketingHierarchyGroupDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-marketinghierarchygroupdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchygroupdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f911a00f5f1f828952a1ec0f741d64f47a344b52e8f2d8a4bb4c9e1d428f958
products:
  - Salesforce Platform
---
# MarketingHierarchyGroupDef

Represents a definition for a marketing hierarchy group, including its label, description, usage type, and active status.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### usageType

- **Type:** [MktHierarchyGroupUsageType (enumeration of type string)](#mkthierarchygroupusagetype-type)
- **Required:** Yes
- **Description:** Specifies the categorical usage classification for this MarketingHierarchyGroupDef component, determining how the hierarchy group definition is applied within the marketing hierarchy structure.

## MktHierarchyGroupUsageType Type

Represents a usage type classification for a marketing hierarchy group, used to categorize or define how a hierarchy group is applied or referenced within marketing structures.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyMarketingHierarchyGroupDef.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<MarketingHierarchyGroupDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyMarketingHierarchyGroupDef</fullName>
    <!-- <description>Description</description> -->
    <!-- <isActive>false</isActive> -->
    <label>Label</label>
</MarketingHierarchyGroupDef>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MarketingHierarchyGroupDef</name>
    </types>
    <version>XX.0</version>
</Package>
```

