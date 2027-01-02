---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eec8d0043af7035819a576899f56b643cd05ea998d427cd50fa6e70b341de03
title: DsarPolicyPath
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-dsarpolicypath.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dsarpolicypath.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b66ed505c6ff98ebcf9f56da1a6f9e6b6397d5a17556ef3d40489a8bfabded1a
products:
  - Salesforce Platform
---

# DsarPolicyPath

Represents a path in a Data Subject Access Request (DSAR) policy, defining its object reference, key field, traversal paths, and child relationship.

## Fields

### fields

- **Type:** [DsarPolicyField[]](#dsarpolicyfield-type)
- **Required:** No
- **Description:** Represents the collection of DsarPolicyField components that define the individual fields included in this policy path. Multiple entries are allowed.

### isChild

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this path represents a child relationship relative to its parent path in the policy hierarchy. When true, the path is treated as a child traversal.

### keyField

- **Type:** string
- **Required:** No
- **Description:** Specifies the field name used as the key to relate this path's object to its parent object in the traversal hierarchy.

### objectRef

- **Type:** string
- **Required:** Yes
- **Description:** Specifies the API name of the object referenced by this policy path.

### paths

- **Type:** DsarPolicyPath[]
- **Required:** No
- **Description:** Represents nested DsarPolicyPath components that define further traversal paths from the current object. Multiple entries are allowed.

## DsarPolicyField Type

Represents a field in a Data Subject Access Request (DSAR) policy, including its API name and label.

### Fields

#### fieldApiName

- **Type:** string
- **Required:** Yes
- **Description:** The API name of the field referenced by this DsarPolicyField component.

#### fieldLabel

- **Type:** string
- **Required:** No
- **Description:** The label of the field referenced by this DsarPolicyField component.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyDsarPolicyPath.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<DsarPolicyPath xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyDsarPolicyPath</fullName>
    <!-- <isChild>false</isChild> -->
    <!-- <keyField>KeyField</keyField> -->
    <objectRef>ObjectRef</objectRef>
</DsarPolicyPath>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DsarPolicyPath</name>
    </types>
    <version>XX.0</version>
</Package>
```

