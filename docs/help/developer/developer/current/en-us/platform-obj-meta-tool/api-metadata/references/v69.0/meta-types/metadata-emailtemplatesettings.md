---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 177180998342468035d13e342648fda79956fc02cfddbd980999d6acd6e62b3d
title: EmailTemplateSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-emailtemplatesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-emailtemplatesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76b0ec7d885212cb0c1a8a4845d677e58cb9ddde7708be7697818f520fb9567a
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

