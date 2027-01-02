---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c185ceb71de887ef6ffd225ae4b64527c8044a957c02386d7741491fc05553e
title: GlobalConsentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-globalconsentdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-globalconsentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76c51f0b78dda3c1a650801cbd01a8046cbd9ded3eae03e30263c194544b2b67
products:
  - Salesforce Platform
---
# GlobalConsentDefinition

Represents a global consent definition, including a required label and optional description, key attributes, and active status.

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

### keyAttributes

- **Type:** string
- **Required:** No
- **Description:** Specifies the key attributes of the global consent definition.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyGlobalConsentDefinition.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<GlobalConsentDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyGlobalConsentDefinition</fullName>
    <!-- <description>Description</description> -->
    <!-- <isActive>false</isActive> -->
    <label>Label</label>
</GlobalConsentDefinition>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>GlobalConsentDefinition</name>
    </types>
    <version>XX.0</version>
</Package>
```

