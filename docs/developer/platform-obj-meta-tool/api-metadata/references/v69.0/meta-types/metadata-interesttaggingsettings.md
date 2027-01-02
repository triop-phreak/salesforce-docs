---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8284d20609266b23c5a44eeb91f4e5e06d6352acf0086b8775e3119751899746
title: InterestTaggingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-interesttaggingsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-interesttaggingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5beb0a67733483e2965170029d3bc113dad6ac727a3469cf539cf5deb1c60731
products:
  - Salesforce Platform
---

# InterestTaggingSettings

Represents settings for Interest Tags, which your users can add to client records to capture client needs, interests, and prospecting opportunities.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`InterestTaggingSettings` values are stored in the `InterestTagging.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 54.0.

## Special Access Rules

Before you enable Interest Tags, you must enable Topics for Financial Services Cloud objects and assign Interest Tags permissions to users. See [Interest Tags](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_interest_tags.htm).

## Fields

### enableInterestTagging

- **Type:** boolean
- **Required:** No
- **Description:** Enables Interest Tags in your org when set to `true`.

## Declarative Metadata Sample Definition

The following is an example of an InterestTaggingSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<InterestTaggingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableInterestTagging>true</enableInterestTagging>
</InterestTaggingSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>InterestTagging</members>
        <name>Settings</name>
    </types>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

