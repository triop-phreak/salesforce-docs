---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37f8fc4da27dcc9cc776fa3411f113fb590ea944c7e3531b99beed7424509cf4
title: AiBundleVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aibundleversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aibundleversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f341ede49c6f965223560f61e11a4e7ff6e79ebe8a19e94fd8b6e2a43475b60f
products:
  - Salesforce Platform
---

# AiBundleVersion

Represents a versioned bundle of AI configuration or content.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyAiBundleVersion.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AiBundleVersion xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyAiBundleVersion</fullName>
    <description>Description</description>
</AiBundleVersion>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AiBundleVersion</name>
    </types>
    <version>XX.0</version>
</Package>
```

