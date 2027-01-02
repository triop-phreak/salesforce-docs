---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1043a8fb7056ea5b33908c12e22a54e21c3f34e6b95394fd247bfe3bea14c2
title: DataWeaveResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataweaveresource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataweaveresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f098718ae0e7d68f07fcca567eb704b9d256f8454d51d65218fa4c8bf476686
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

