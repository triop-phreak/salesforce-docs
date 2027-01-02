---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4c89876d91e53a76b71326d11b58a64362b010c861d4bd6b4ab1b3b7e5b63b
title: MCETransformationsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mcetransformationssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mcetransformationssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c887b6284f36f2047ae1c443178c63ee5583d149432a31351cfe4dbefa12c2c2
products:
  - Salesforce Platform
---
# MCETransformationsSettings

Controls Flow Builder's integration with Marketing Cloud Engagement (MCE), including sending contacts to MCE emails and journeys.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MCETransformationsSettings values are stored in the `MCETransformations.settings` file in the `settings` folder. The `.settings` files are different from other named components because there's only one settings file for each settings component.

## Version

Introduced in API version 68.0.

## Fields

### enableMcetContactKeyOverride

- **Type:** boolean
- **Required:** No
- **Description:** Allows flows to override the ContactKey field when sending a contact to a Marketing Cloud Journey via the Send to Journey action. Requires `enableMceTransformations` to be enabled.

### enableMceTransformations

- **Type:** boolean
- **Required:** No
- **Description:** Enables Flow Builder access to Marketing Cloud Engagement (MCE) sending capabilities for the org. This field must be enabled before the other MCETransformationsSettings fields take effect.

### enableMcetSendToEmail

- **Type:** boolean
- **Required:** No
- **Description:** Allows flows to send contacts to Marketing Cloud Emails via the Send to MCE Email action. Requires `enableMceTransformations` to be enabled.

### enableMcetTriggerJourney

- **Type:** boolean
- **Required:** No
- **Description:** Allows flows to send contacts to Marketing Cloud Journeys via the Send to Journey action. Requires `enableMceTransformations` to be enabled.

## Declarative Metadata Sample Definition

The following is an example of the MCETransformations.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<MCETransformationsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableMceTransformations>true</enableMceTransformations>
	<enableMcetContactKeyOverride>true</enableMcetContactKeyOverride>
	<enableMcetSendToEmail>true</enableMcetSendToEmail>
	<enableMcetTriggerJourney>true</enableMcetTriggerJourney>
</MCETransformationsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the MCETransformations settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>MCETransformations</members>
 <name>Settings</name>
	</types>
	<version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

