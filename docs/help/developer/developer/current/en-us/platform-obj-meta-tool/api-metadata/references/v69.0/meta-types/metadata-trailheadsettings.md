---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08df033649cf5922340bc27251d892642aa02dfe915bd9a72701c9c7277ab0b4
title: TrailheadSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-trailheadsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-trailheadsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22f9b0f20be07a336f507682bc8c91136fd1cfd8579c6319994b5b49c1dd5d72
products:
  - Salesforce Platform
---
# TrailheadSettings

Represents an org’s integration with Trailhead for Learning Paths or Enablement programs, including access to enablement sites (formerly myTrailhead).

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

TrailheadSettings values are stored in the `Trailhead.settings` file in the `settings` directory. The `.settings` files are different from other named components because there's only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Special Access Rules

To access enablement site (myTrailhead) content, the org must have a Sales Enablement license.

## Fields

### enableConfettiEffect

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether animated confetti plays on the screen after a user reaches certain milestones, such as completing an Enablement program in the Guidance Center. The default value of this field is `false`.

### enableMyTrailheadPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the org is connected to an enablement site (myTrailhead). The default value of this field is `true`.

### enableTrailheadInLexTerms

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the terms and conditions for showing Trailhead content in Lightning Experience are accepted in your org. The default value of this field is `false`.

## Declarative Metadata Sample Definition

The following is an example of a TrailheadSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<TrailheadSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableMyTrailheadPref>true</enableMyTrailheadPref>
</TrailheadSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Trailhead</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

