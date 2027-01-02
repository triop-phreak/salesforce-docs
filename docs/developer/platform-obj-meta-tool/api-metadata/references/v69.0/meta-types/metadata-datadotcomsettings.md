---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a57501be3a9f5610c08e22fda3a372304ddea87de884152f12dff422c8aa8b39
title: DataDotComSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datadotcomsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datadotcomsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 183ed8fdc82e479f1e48db309044184f1882d902d84f6968defb6496879c85d3
products:
  - Salesforce Platform
---

# DataDotComSettings

Represents the org's Data.com settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataDotComSettings values are stored in the `DataDotCom.settings` file in the `settings` folder.

## Version

Introduced in API version 47.0.

## Fields

### enableAccountExportButtonOff

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Account Export to Excel is enabled for Prospector (`true`) or not (`false`). Default value is `false`.

### enableAccountImportButtonOff

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Account Import to CRM is enabled for Prospector (`true`) or not (`false`). Default value is `false`.

### enableAllowDupeContactFromLead

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Prospector Lead Import Duplicate Check is enabled (`true`) or not (`false`). Default value is `false`.

### enableAllowDupeLeadFromContact

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Prospector Contact Import Duplicate Check is enabled (`true`) or not (`false`). Default value is `false`.

### enableCleanUpgradeRequested

- **Type:** boolean
- **Required:** No
- **Description:** This field is no longer in use.

### enableContactExportButtonOff

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Contact Export to Excel is enabled for Prospector (`true`) or not (`false`). Default value is `false`.

### enableContactImportButtonOff

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Contact Import to CRM is enabled for Prospector (`true`) or not (`false`). Default value is `false`.

### enableDatacloudAPIEnabled

- **Type:** boolean
- **Required:** No

### enableDataDotComCleanEnabled

- **Type:** boolean
- **Required:** No

### enableDataDotComOptOutsEnabled

- **Type:** boolean
- **Required:** No

### enableDDCSocialKeyEnabled

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataDotComSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataDotComSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAccountExportButtonOff>true</enableAccountExportButtonOff>
	<enableAccountImportButtonOff>true</enableAccountImportButtonOff>
	<enableAllowDupeContactFromLead>true</enableAllowDupeContactFromLead>
	<enableAllowDupeLeadFromContact>true</enableAllowDupeLeadFromContact>
	<enableContactExportButtonOff>true</enableContactExportButtonOff>
	<enableContactImportButtonOff>true</enableContactImportButtonOff>
</DataDotComSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>DataDotCom</members>
		<name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

