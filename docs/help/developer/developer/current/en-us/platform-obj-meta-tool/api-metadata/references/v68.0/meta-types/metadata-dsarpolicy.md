---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de9fd3eb46bc3134af54f602eae9c23ce87c90ba85f5f689505fb2be54cdf93e
title: DsarPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-dsarpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dsarpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d739f8b47297ca39dcc52fe718db26762c6e4a7eb76cdec5ee76871272608c8
products:
  - Salesforce Platform
---
# DsarPolicy

Represents a Data Subject Access Request (DSAR) policy, including its label, description, active status, and the paths used to process data subject requests.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### paths

- **Type:** [DsarPolicyPath[]](#dsarpolicypath-type)
- **Required:** No
- **Description:** Represents one or more DsarPolicyPath components that define the data retrieval paths associated with the policy. Multiple entries are allowed.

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

## DsarPolicyPath Type

Represents a path in a Data Subject Access Request (DSAR) policy, defining its object reference, key field, traversal paths, and child relationship.

### Fields

#### fields

- **Type:** [DsarPolicyField[]](#dsarpolicyfield-type)
- **Required:** No
- **Description:** Represents the collection of DsarPolicyField components that define the individual fields included in this policy path. Multiple entries are allowed.

#### isChild

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this path represents a child relationship relative to its parent path in the policy hierarchy. When true, the path is treated as a child traversal.

#### keyField

- **Type:** string
- **Required:** No
- **Description:** Specifies the field name used as the key to relate this path's object to its parent object in the traversal hierarchy.

#### objectRef

- **Type:** string
- **Required:** Yes
- **Description:** Specifies the API name of the object referenced by this policy path.

#### paths

- **Type:** [DsarPolicyPath[]](#dsarpolicypath-type)
- **Required:** No
- **Description:** Represents nested DsarPolicyPath components that define further traversal paths from the current object. Multiple entries are allowed.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyDsarPolicy.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<DsarPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyDsarPolicy</fullName>
    <!-- <description>Description</description> -->
    <isActive>false</isActive>
    <label>Label</label>
</DsarPolicy>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DsarPolicy</name>
    </types>
    <version>XX.0</version>
</Package>
```

