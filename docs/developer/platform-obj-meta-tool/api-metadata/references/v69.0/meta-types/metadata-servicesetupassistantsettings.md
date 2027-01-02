---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf86b2f1cacee5417b0387ccc7bf7870c3e9e4732d5ca56d013adb64c4bfb85a
title: ServiceSetupAssistantSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-servicesetupassistantsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-servicesetupassistantsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69640f15a72f20828f9e281834605a329d5b78db4e231d71a52190fe5be4a8cb
products:
  - Salesforce Platform
---
# ServiceSetupAssistantSettings

Represents an organization’s Service Setup Assistant settings. The Service Setup Assistant can be used to set up a basic service console app.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ServiceSetupAssistantSettings values are stored in the `ServiceSetupAssistant.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 50.0.

## Fields

### enableServiceSetupAssistant

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Service Setup Assistant is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of a ServiceSetupAssistantSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ServiceSetupAssistantSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableServiceSetupAssistant>true</enableServiceSetupAssistant>
</ServiceSetupAssistantSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

