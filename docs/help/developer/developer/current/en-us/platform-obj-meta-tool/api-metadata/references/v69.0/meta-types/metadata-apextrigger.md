---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c695a8a8aa0ebc154528d90c71032f77705210498f4bd314318e8f5e464de068
title: ApexTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apextrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apextrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bd198f2b4def427378d7c661833af3f416d36147e9b0504e9af4b18a347396f
products:
  - Salesforce Platform
---

# ApexTrigger

Represents an Apex trigger. A trigger is Apex code that executes before or after specific data manipulation language (DML) events occur, such as before object records are inserted into the database, or after records have been deleted.

For more information, see “Manage Apex Triggers” in Salesforce Help.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## Fields

### apiVersion

- **Type:** double
- **Required:** Yes
- **Description:** Required. The API version for this trigger. Every trigger has an API version specified at creation.

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** The Apex trigger definition. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The Apex trigger name. The name can only contain characters, letters, and the underscore (_) character, must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### packageVersions

- **Type:** [PackageVersion[]](./metadata-apexclass.md#packageversion-type)
- **Required:** No
- **Introduced:** API version 16.0
- **Description:** The list of installed managed package versions that are referenced by this Apex trigger.

For more information about managed packages, see the [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm).

### status

- **Type:** ApexCodeUnitStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The status of the Apex trigger. The following string values are valid:
- **Possible values:**
  - **Active** — The trigger is active.
  - **Inactive** — The trigger is inactive, but not deleted.
  - **Deleted** — The trigger is marked for deletion. Useful for managed packages, because it allows a trigger to be deleted when a managed package is updated.

## Declarative Metadata Sample Definition

The following sample creates the `MyhelloWorld.trigger` trigger, and the corresponding `MyHelloWorld.trigger-meta.xml` metadata file.

`MyHelloWorld.trigger` file:

```
trigger helloWorldAccountTrigger on Account (before insert) {

  Account[] accs = Trigger.new;

   MyHelloWorld.addHelloWorld(accs);
}
```

`MyHelloWorld.trigger-meta.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexTrigger xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
</ApexTrigger>
```

## Supported Calls

All Metadata API calls except CRUD-Based Calls, which prevents deployment outside of proper deployment lifecycle and test-execution constraints.

## File Suffix and Directory Location

The file suffix is `.trigger` for the trigger file. The accompanying metadata file is named `TriggerName-meta.xml`.

Apex triggers are stored in the `triggers` folder in the corresponding package directory.

## Version

Triggers are available in API version 10.0 and later.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

