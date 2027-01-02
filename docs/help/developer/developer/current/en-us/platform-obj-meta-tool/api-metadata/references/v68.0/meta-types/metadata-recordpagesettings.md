---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8133b99db58ea074716ee765999f0c1bd12d3480e81552d5bf0fa475a705bc74
title: RecordPageSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-recordpagesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordpagesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0115bc8c70e8fa4caf7a03d5c245eabf5bdb64eb11180d5790bef1e9b0ecc65
products:
  - Salesforce Platform
---
# RecordPageSettings

Represents an org’s record page settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RecordPageSettings values are stored in a single file named `RecordPage.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Record page settings are available in API version 47.0 and later.

## Fields

### enableActivityRelatedList

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default activities view is related lists (`true`) or activity timeline (`false`).

### enableDynamicForms

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0 and later.
- **Description:** Indicates whether Dynamic Forms is enabled for the org.

### enableFullRecordView

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default record page view is full view (`true`) or grouped view (`false`).

## Declarative Metadata Sample Definition

This is a sample `recordpage.settings` metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
<RecordPageSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableDynamicForms>true</enableDynamicForms>
    <enableActivityRelatedList>true</enableActivityRelatedList>
    <enableFullRecordView>true</enableFullRecordView>
</RecordPageSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Record Page settings metadata for an organization

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>RecordPage</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

