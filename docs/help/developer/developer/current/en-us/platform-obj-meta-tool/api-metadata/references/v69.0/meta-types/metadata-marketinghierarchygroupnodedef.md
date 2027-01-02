---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ec70fbc2d5b461c771449b1f27cb8b093008c6903f7171aae6e504db5c2525a
title: MarketingHierarchyGroupNodeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-marketinghierarchygroupnodedef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchygroupnodedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 361f526dac5ddda431534bd8ace183140523f8596373a321d5c19df94992102f
products:
  - Salesforce Platform
---
# MarketingHierarchyGroupNodeDef

Represents a configuration that associates a marketing hierarchy node definition with a marketing hierarchy group definition, including descriptive label, description, and parent rules governing the node's placement within the group hierarchy.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### marketingHierGroupDef

- **Type:** string
- **Required:** Yes
- **Description:** The name of the marketing hierarchy group definition that this node definition belongs to.

### marketingHierNodeDef

- **Type:** string
- **Required:** Yes
- **Description:** The name of the marketing hierarchy node definition that this component configures within the associated hierarchy group.

### parentRules

- **Type:** [MktHierGrpNodeRuleDef[]](#mkthiergrpnoderuledef-type)
- **Required:** No
- **Description:** A collection of MktHierGrpNodeRuleDef components that define the rules governing the parent relationships for this hierarchy group node definition. Multiple entries are allowed.

## MktHierGrpNodeRuleDef Type

Represents a rule definition that determines eligible parent hierarchy group nodes for a related hierarchy group node, including an active status flag and a validation error message returned when the rule conditions are not met.

### Fields

#### eligibleParentHierGrpNd

- **Type:** string
- **Required:** No
- **Description:** The name of the hierarchy group node that is permitted to serve as a parent node under this rule definition.

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### relatedHierGroupNode

- **Type:** string
- **Required:** Yes
- **Description:** The name of the hierarchy group node to which this rule definition applies. Required.

#### validationErrorMessage

- **Type:** string
- **Required:** No
- **Description:** The error message displayed when a validation check defined by this rule definition fails.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyMarketingHierarchyGroupNodeDef.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<MarketingHierarchyGroupNodeDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyMarketingHierarchyGroupNodeDef</fullName>
    <!-- <description>Description</description> -->
    <label>Label</label>
    <marketingHierGroupDef>MarketingHierGroupDef</marketingHierGroupDef>
    <marketingHierNodeDef>MarketingHierNodeDef</marketingHierNodeDef>
</MarketingHierarchyGroupNodeDef>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MarketingHierarchyGroupNodeDef</name>
    </types>
    <version>XX.0</version>
</Package>
```

