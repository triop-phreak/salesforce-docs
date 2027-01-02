---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c7e27c51fec1c1abf7b117ba35405a18a23f30e21f0c4809c12ed801bab7605
title: SourceTrackingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-sourcetrackingsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sourcetrackingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9183a0b568620f75ac14c92d8d1a45d053cf9c09b6ff71fbf16894ff12c97b7c
products:
  - Salesforce Platform
---
# SourceTrackingSettings

Represents settings for source tracking, so that changes you make in your Developer and Developer Pro sandboxes or local workspace can be tracked.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SourceTrackingSettings values are stored in the `SourceTracking.settings` file in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Beta.

SourceTrackingSettings is available in API version 49.0 and later.

## Fields

### enableSourceTrackingSandboxes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to enable source tracking automatically when Developer or Developer Pro sandboxes are created or refreshed (`true`) or not (`false`). The default value is `false`.

If you set `enableSourceTrackingSandboxes` back to `false` after it was enabled, a sandbox that is tracking source changes continues to do so until it is refreshed.

This field applies to production orgs only; in other orgs, this field is ignored.

**note:** You don't need to have the Developer Hub (DevHub) enabled in the same org to enable source tracking.

## Declarative Metadata Sample Definition

The following is an example of a SourceTrackingSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SourceTrackingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableSourceTrackingSandboxes>true</enableSourceTrackingSandboxes>
</SourceTrackingSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

