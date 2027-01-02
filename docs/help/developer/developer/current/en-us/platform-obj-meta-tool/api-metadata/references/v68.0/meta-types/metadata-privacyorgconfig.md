---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e60090b3805114182dcda969804bd0d7644918689fd8d23cc832e246659a3b9
title: PrivacyOrgConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-privacyorgconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-privacyorgconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d7f6c46e152de9512fba30b5787bd4b8426b89a095d121cdd92ee607e4d5981
products:
  - Salesforce Platform
---
# PrivacyOrgConfig

Represents a configuration setting for privacy-related org-level preferences. The setting stores a labeled key-value pair that defines the setting's type and value.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### type

- **Type:** PrivacyOrgConfigType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the type of privacy org configuration, defined in the PrivacyOrgConfigType enumeration.

### value

- **Type:** string
- **Required:** No
- **Description:** The value for the configuration setting that the type field identifies.

## PrivacyOrgConfigType Type

Represents a configuration type for privacy organization settings.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyPrivacyOrgConfig.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<PrivacyOrgConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyPrivacyOrgConfig</fullName>
    <label>Label</label>
    <!-- <value>Value</value> -->
</PrivacyOrgConfig>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PrivacyOrgConfig</name>
    </types>
    <version>XX.0</version>
</Package>
```

