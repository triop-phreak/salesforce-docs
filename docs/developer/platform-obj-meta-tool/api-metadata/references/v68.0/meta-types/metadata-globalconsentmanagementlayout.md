---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 888e2f4d8b96b93682782c5a90bc6e23a2e46a843207c5d0a6e2621e72e87287
title: GlobalConsentManagementLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-globalconsentmanagementlayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-globalconsentmanagementlayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb14f31def463997daaa4d8a5b56973af202f39a480d4c2c6a6316a3f377ab83
products:
  - Salesforce Platform
---
# GlobalConsentManagementLayout

Represents a layout configuration for managing global consent, including the consent type, a label, an optional description, and the associated layout.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### consentType

- **Type:** GlblConsentMgmtConsentType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the category of consent that this GlobalConsentManagementLayout component governs.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### layout

- **Type:** string
- **Required:** No
- **Description:** The name of the layout for this consent management configuration.

## GlblConsentMgmtConsentType Type

Represents the type of consent in global consent management.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyGlobalConsentManagementLayout.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<GlobalConsentManagementLayout xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyGlobalConsentManagementLayout</fullName>
    <!-- <description>Description</description> -->
    <label>Label</label>
    <!-- <layout>Layout</layout> -->
</GlobalConsentManagementLayout>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>GlobalConsentManagementLayout</name>
    </types>
    <version>XX.0</version>
</Package>
```

