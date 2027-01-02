---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4f6369e2fe4cc8ace16235cac36cd07801095917aad5f3eb8f4de13caf75b95
title: ExperienceBundleSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-experiencebundlesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencebundlesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17b489b35224fc9efd8415eff914826a0b84cb5905a326b99a54e98d45dd9621
products:
  - Salesforce Platform
---

# ExperienceBundleSettings

Represents the org setting that enables the ExperienceBundle metadata type for Aura sites in Experience Cloud. The setting doesn’t affect LWR sites, which use ExperienceBundle by default.

**note:** ExperienceBundle is a text-based code structure of the settings and site components, such as pages, branding sets, and themes, that make up an Experience Builder site. Developers can quickly update and deploy one or more Experience Builder sites programmatically using their preferred development tools.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExperienceBundleSettings values are stored in a single file named `ExperienceBundle.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 46.0.

## Fields

### enableExperienceBundleMetadata

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the ExperienceBundle metadata type is enabled for Aura sites. Default is `false`. LWR sites use ExperienceBundle by default.

## Declarative Metadata Sample Definition

Here’s an example of `ExperienceBundle.settings` that references the previous definition.

```
<ExperienceBundleSettings xmlns="http://soap.sforce.com/2006/04/metadata">
        <enableExperienceBundleMetadata>true</enableExperienceBundleMetadata>
</ExperienceBundleSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

