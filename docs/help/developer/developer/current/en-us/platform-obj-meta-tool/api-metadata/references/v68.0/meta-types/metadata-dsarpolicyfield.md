---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0c6d3de9730bab6869e65ae1f62d2ca62f4981a990224e8d0b1c4b9c5af9306
title: DsarPolicyField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-dsarpolicyfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dsarpolicyfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d643a810aa2f55aaaa04c888ce476fc4ab28b1e617d1459353af988ceee52900
products:
  - Salesforce Platform
---

# DsarPolicyField

Represents a field in a Data Subject Access Request (DSAR) policy, including its API name and label.

## Fields

### fieldApiName

- **Type:** string
- **Required:** Yes
- **Description:** The API name of the field referenced by this DsarPolicyField component.

### fieldLabel

- **Type:** string
- **Required:** No
- **Description:** The label of the field referenced by this DsarPolicyField component.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyDsarPolicyField.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<DsarPolicyField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyDsarPolicyField</fullName>
    <fieldApiName>FieldApiName</fieldApiName>
    <!-- <fieldLabel>FieldLabel</fieldLabel> -->
</DsarPolicyField>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DsarPolicyField</name>
    </types>
    <version>XX.0</version>
</Package>
```

