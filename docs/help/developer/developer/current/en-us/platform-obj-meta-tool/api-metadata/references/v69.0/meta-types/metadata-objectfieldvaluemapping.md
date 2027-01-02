---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cd5550dd7c00dafa9e221268695b1990905d8f3dbccbb87a65dc7c91a8ee6b1
title: ObjectFieldValueMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-objectfieldvaluemapping.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-objectfieldvaluemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df9ccf21799cf47a7b2ea642862cf0c6b835813965f22b3d3a46888f6c385e49
products:
  - Salesforce Platform
---
# ObjectFieldValueMapping

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectField

- **Type:** string
- **Required:** Yes

### objectName

- **Type:** string
- **Required:** Yes

### usageType

- **Type:** ObjFldValMapUsageType (enumeration of type string)
- **Required:** Yes

### value

- **Type:** int
- **Required:** Yes

