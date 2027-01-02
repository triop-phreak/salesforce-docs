---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9668dce3a483746eef75c8bda20d1ed562fd1b828589e2d32b0a25b80cf2135
title: ReleaseMgmtSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/metadata-apis/meta-releasemgmtsettings.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/meta-releasemgmtsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d47f7a5b238f30611454776923006d2081509d28fe97ec851087ae39fac32b70
products:
  - Agentforce IT Service
---

# ReleaseMgmtSettings

Represents the settings for enabling Release Management features of IT Service Management.

## Parent Type and Manifest Access

This type extends the Metadata metadata type and inherits its fullName field.

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name.

## File Suffix and Directory Location

ReleaseMgmtSettings values are stored in the ReleaseMgmtSettings.settings file in the settings folder. The .settings files are different from other named components, because there is only one settings file for each settings component.

## Version

ReleaseMgmtSettings components are available in API version 64.0 and later.

## Fields

### enableITSMReleaseMgmt

-   **Type**: boolean
-   **Description**: Indicates whether the Release Management feature of IT Service Management is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableReleaseEventCreation

-   **Type**: boolean
-   **Description**: Indicates whether the Release Management Event Creation feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of a ReleaseMgmtSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ReleaseMgmtSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableITSMReleaseMgmt>true</enableITSMReleaseMgmt>
	<enableReleaseEventCreation>false</enableReleaseEventCreation>
</ReleaseMgmtSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ReleaseMgmt</members>
        <name>Settings</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the package.xml manifest file doesn't apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting.

