---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4bbb09a8572c097ac58c60da4dd3fbb9f416c15d4a069808e509fdf718d421a
title: RealTimeEventSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-realtimeeventsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-realtimeeventsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3f5ef9541789d062cf366162f4fbd0ac33b544882bb880bfd8b757235c36d2c
products:
  - Salesforce Platform
---
# RealTimeEventSettings

Represents the list of Real-Time Event entities that you want to enable or disable.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Real-Time Event settings are stored in a single file named `RealTimeEvent.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 50.0.

## Fields

### realTimeEvents

- **Type:** [RealTimeEvent[]](#realtimeevent-type)
- **Required:** No
- **Description:** Represents the list of Real-Time Event entities that you want to enable or disable.

## RealTimeEvent Type

Represents one of the Real-Time Event entities that you want to enable or disable.

### Fields

#### entityName

- **Type:** string
- **Required:** Yes
- **Description:** The storage or streaming entity name that you want to modify. For example: ApiEvent or ApiEventStream.

#### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether you want the storage or streaming capability to be enabled (`true`) or disabled (`false`).

## Declarative Metadata Sample Definition

The following is an example `RealTimeEvent.settings` metadata file:

```
<?xml version=“1.0” encoding=“UTF-8"?>
<RealTimeEventSettings xmlns=“http://soap.sforce.com/2006/04/metadata”/>
  <realTimeEvents>
    <entityName>ApiEventStream</entityName>
    <isEnabled>true</isEnabled>
  </realTimeEvents>
  <realTimeEvents>
    <entityName>ApiEvent</entityName>
    <isEnabled>true</isEnabled>
  </realTimeEvents>
</RealTimeEventSettings>
```

The following is an example `package.xml` manifest that references the RealTimeEventSettings definitions:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>RealTimeEvent</members>
        <name>Settings</name>
    </types>
    <version>51.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

