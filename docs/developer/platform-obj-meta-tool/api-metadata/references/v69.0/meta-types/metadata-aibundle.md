---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b9e66f7f21d793254a9faa591ccd5b158f71fc72196e9eb17cce3a229dfda4
title: AiBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aibundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aibundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9da6d3c594ea8385dcf8706777cf1ab8aedd1b6f1478e31b5a3f86334d9d5ee
products:
  - Salesforce Platform
---

# AiBundle

Represents a named AI bundle configuration, identified by a label and an optional description.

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

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyAiBundle.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AiBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyAiBundle</fullName>
    <description>Description</description>
    <label>Label</label>
</AiBundle>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AiBundle</name>
    </types>
    <version>69.0</version>
</Package>
```

