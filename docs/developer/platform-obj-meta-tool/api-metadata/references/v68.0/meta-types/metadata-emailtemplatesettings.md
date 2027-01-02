---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60f7d7b9e6ad2d446437a2a4d953472497ef8d9f8eb870ce115fd942ddac6319
title: EmailTemplateSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-emailtemplatesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-emailtemplatesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03f3d8739c6ca7ccc54529c8c06bac6d23a6b1cc5aa82235d8741027509c741e
products:
  - Salesforce Platform
---
# EmailTemplateSettings

Represents an org’s email template settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmailTemplateSettings values are stored in the `EmailTemplate.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableTemplateEnhancedFolderPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Folders and Enhanced Sharing for Email Templates is enabled (`true`) or not (`false`). This feature allows users to create and manage folders for email templates.

Default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the package file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>EmailTemplate</members>
        <name>Settings</name>
    </types>
</Package>
```

The package file references the following EmaillTemplate.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmailTemplateSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableTemplateEnhancedFolderPref>true</enableTemplateEnhancedFolderPref>
</EmailTemplateSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

