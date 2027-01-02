---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37768da4f75e1e12c1dee870328079f6143e153b097d348c56392de854692152
title: ServiceItsmIntelligenceUddSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/metadata-apis/meta-serviceitsmintelligenceuddsettings.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/meta-serviceitsmintelligenceuddsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7e2fe4f36f36cde8b37dd4a28d363fcd1251bba014a5186d5877b78a1ce4c44
products:
  - Agentforce IT Service
---

# ServiceItsmIntelligenceUddSettings

Represents the settings for enabling IT Service Management (ITSM) Intelligence features, including Proactive Assistance, Einstein for Incident Management, and IT Service Agent capabilities.

## Parent Type and Manifest Access

This type extends the Metadata metadata type and inherits its fullName field.

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name.

## File Suffix and Directory Location

ServiceItsmIntelligenceUddSettings values are stored in the ServiceItsmIntelligenceUddSettings.settings file in the settings folder. The .settings files are different from other named components, because there is only one settings file for each settings component.

## Version

ServiceItsmIntelligenceUddSettings components are available in API version 65.0 and later.

## Fields

### enableCheckIncAttrProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Check Incident Attributes Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableEinsteinAssignGrpInc

-   **Type**: boolean
-   **Description**: Indicates whether the Assign Incidents with Einstein feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableEinsteinProbmCreationInc

-   **Type**: boolean
-   **Description**: Indicates whether the Create Problems with Einstein feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncAsgntProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Incident Assignment Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncPrpsRsolSumProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Propose Resolution Summary for Incident Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncRootCseSumProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Create Incident Root Cause Summary Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncSmlrRecProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Associate Similar Incidents to Incident Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncSrvcPlanProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Create Service Plan for Incident Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIncSummaryProactvAsst

-   **Type**: boolean
-   **Description**: Indicates whether the Summarize Incident Proactive Assistance feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableItSrvcsEmployeeAgent

-   **Type**: boolean
-   **Description**: Indicates whether the IT Service Employee Agent feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableItSrvcsFulfillerAgent

-   **Type**: boolean
-   **Description**: Indicates whether the IT Service Fulfiller Agentforce Agent feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableProactvAsstforItSrvcs

-   **Type**: boolean
-   **Description**: Indicates whether the Proactive Assistance for Incidents feature is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of a ServiceItsmIntelligenceUddSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ServiceItsmIntelligenceUddSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCheckIncAttrProactvAsst>true</enableCheckIncAttrProactvAsst>
    <enableEinsteinAssignGrpInc>true</enableEinsteinAssignGrpInc>
    <enableEinsteinProbmCreationInc>true</enableEinsteinProbmCreationInc>
    <enableIncAsgntProactvAsst>true</enableIncAsgntProactvAsst>
    <enableIncPrpsRsolSumProactvAsst>true</enableIncPrpsRsolSumProactvAsst>
    <enableIncRootCseSumProactvAsst>true</enableIncRootCseSumProactvAsst>
    <enableIncSmlrRecProactvAsst>true</enableIncSmlrRecProactvAsst>
    <enableIncSrvcPlanProactvAsst>true</enableIncSrvcPlanProactvAsst>
    <enableIncSummaryProactvAsst>true</enableIncSummaryProactvAsst>
    <enableItSrvcsEmployeeAgent>true</enableItSrvcsEmployeeAgent>
    <enableItSrvcsFulfillerAgent>true</enableItSrvcsFulfillerAgent>
    <enableProactvAsstforItSrvcs>true</enableProactvAsstforItSrvcs>
</ServiceItsmIntelligenceUddSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ServiceItsmIntelligenceUdd</members>
        <name>Settings</name>
    </types>
    <version>65.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the package.xml manifest file doesn't apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting.

