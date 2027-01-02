---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 729cb4c6d8b08af05a50ec004cffd32fa977cbcf7ad3d3cc4edb499ebdb8f8de
title: DataWeaveResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-dataweaveresource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataweaveresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca2e4325e5b4e5f8806c1a5b8e6bcac08bf1ff06b3c384698378bef09eca08a
products:
  - Salesforce Platform
---
# DataWeaveResource

Represents the `DataWeaveScriptResource` class that is generated for all DataWeave scripts. DataWeave scripts can be directly invoked from Apex.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

DataWeaveResource components have the suffix `.dwl` and are stored in the `dw` folder.

## Version

Introduced in API version 58.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### apiVersion

- **Type:** double
- **Required:** Yes
- **Description:** Required.

### isGlobal

- **Type:** boolean
- **Required:** No
- **Description:** When set to `true`, the generated `DataWeaveScriptResource` class is global.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Not used.

## Declarative Metadata Sample Definition

The following is an example of a DataWeaveResource component.

`csvToContacts.dwl`

```
%dw 2.0
input records application/csv
output application/apex
---
records map(record) -> {
 FirstName: record.first_name,
 LastName: record.last_name,
 Email: record.email
} as Object {class: "Contact"}
```

`csvToContacts.dwl-meta.xml`

```
<?xml version="1.0" encoding="UTF-8"?>
<DataWeaveResource xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isGlobal>true</isGlobal>
</DataWeaveResource>
```

The following is an example `package.xml` that references the csvToContacts definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
      xmlns="http://soap.sforce.com/2006/04/metadata">
      <types>
            <members>csvToContacts</members>
            <name>DataWeaveResource</name>
      </types>
      <version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

