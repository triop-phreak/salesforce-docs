---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce4c27c4e4145bb8e65bb0799ac63f520a344288723843dd885cf7e1ea65dc3a
title: GlobalValueSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-globalvalueset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-globalvalueset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfbe93b35a18b51b10601767c81c2a68a11d1f3b952d6ff2fa2bdaa8dcda5d8d
products:
  - Salesforce Platform
---

# GlobalValueSet

Represents the metadata for a global picklist value set, which is the set of shared values that custom picklist fields can use. A global value set isn’t a field itself. In contrast, the custom picklist fields that are based on a global picklist are of type ValueSet.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

GlobalValueSet components have the suffix `.globalValueSet` and are stored in the `globalValueSets` folder.

## Version

Introduced in API version 38.0.

In API version 37.0, this component is the GlobalPicklist type.

## Fields

### customValue

- **Type:** [CustomValue[]](./metadata-customvalue.md)
- **Required:** No
- **Description:** Requires at least one value. The list of values, or “global value set,” that’s defined for a global picklist. The global value set is inherited by any custom picklist field that uses that value set. Each value is of type customValue. A global value set can have up to 1,000 total values, including inactive values.

### description

- **Type:** string
- **Required:** No
- **Description:** It’s useful to state the global value set’s purpose and which objects it’s intended for. Limit: 255 characters.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A global value set’s name, which is defined when the global value set is created. Appears as Label in the user interface.

### sorted

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether a global value set is sorted in alphabetical order. By default this value is `false`.

## Declarative Metadata Sample Definition

This UpsellGlobal.globalValueSet is an example of a GlobalValueSet component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GlobalValueSet xmlns="http://soap.sforce.com/2006/04/metadata">
   <description>Updated:This is a basic global value set.</description>
   <masterLabel>UpsellGlobal</masterLabel>
   <customValue>
      <fullName>Maybe</fullName>
      <default>false</default>
      <label>Maybe</label>
   </customValue>
   <customValue>
      <fullName>No</fullName>
      <default>false</default>
      <label>No</label>
   </customValue>
   <customValue>
      <fullName>Yes</fullName>
      <default>false</default>
      <label>Yes</label>
   </customValue>
   <sorted>false</sorted>
</GlobalValueSet>
```

This example `package.xml` references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>UpsellGlobal</members>
        <name>GlobalValueSet</name>
    </types>
    <version>40.0</version>
</Package>
```

Any global value set created in API version 57.0 or later automatically has the `__gvs` suffix appended to the developer name. When you make any CRUD-based call with the GlobalValueSet type, you must append the suffix to the fullName field when you reference the type.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

