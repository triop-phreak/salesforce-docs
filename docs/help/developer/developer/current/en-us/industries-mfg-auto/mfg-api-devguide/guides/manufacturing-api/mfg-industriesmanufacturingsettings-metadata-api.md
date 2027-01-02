---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4be142a7a871549a94598bcceb7c40487b21519278641ad4c7a438cd42295787
title: IndustriesManufacturingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-industriesmanufacturingsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-industriesmanufacturingsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f595892e642dc4001edd5d0b4f06657e0256c72c678fbc192efb11749bb6319
products:
  - Manufacturing
---

# IndustriesManufacturingSettings

Represents the settings for enabling Manufacturing cloud features like Account Forecasts, Account Manager Targets, Manufacturing Programs (program-based business), and Sales Agreements.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesManufacturingSettings values are stored in a single file named IndustriesManufacturing.settings in the settings directory.

## Version

IndustriesManufacturingSettings components are available in API version 47.0 and later.

## Fields

### enableConnectedAssetSrvcsCmpnt

-   **Field Type**: boolean
-   **Description**: Indicates whether the predefined components for Connected Asset Services feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 61.0 and later.
-   **Default value**: `false`

### enableIndManufacturing

-   **Field Type**: boolean
-   **Description**: Indicates whether the Sales Agreements feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIndustriesMfgAccountForecast

-   **Field Type**: boolean
-   **Description**: Indicates whether the Account Forecasts feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIndustriesMfgAdvForecast

-   **Field Type**: boolean
-   **Description**: Indicates whether the Advanced Account Forecasting feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

### enableIndustriesMfgIAS

-   **Field Type**: boolean
-   **Description**: Indicates whether the Default Analytics Dashboards setting, available with the Sales Agreements feature, of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

### enableIndustriesMfgProgram

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manufacturing Programs (program-based business) feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. Available in API version 54.0 and later.
-   **Default value**: `false`

### enableIndustriesMfgTargets

-   **Field Type**: boolean
-   **Description**: Indicates whether the Account Manager Targets feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 49.0 and later.
-   **Default value**: `false`

### enableMfgAgents

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manufacturing Agents feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 64.0 and later.
-   **Default value**: `false`

### enableMfgAgentsExprcCloud

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manufacturing Agents for Experience Cloud feature is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 67.0 and later.
-   **Default value**: `false`

### enableMfgAgentsPilot

-   **Field Type**: boolean
-   **Description**: Reserved for future use.

### enablePtnrLeadMgmtMappings

-   **Field Type**: boolean
-   **Description**: Indicates whether the Vehicle And Asset Finance feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 60.0 and later.
-   **Default value**: `false`

### enableVehAndAstLending

-   **Field Type**: boolean
-   **Description**: Indicates whether the Vehicle and Asset Lending feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 62.0 and later.
-   **Default value**: `false`

### enableVehicleAndAssetFinance

-   **Field Type**: boolean
-   **Description**: Indicates whether the Vehicle And Asset Finance feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 60.0 and later.
-   **Default value**: `false`

### enableVehAssetFinAddtnlCmpnts

-   **Field Type**: boolean
-   **Description**: Indicates whether the predefined components for Vehicle And Asset Finance feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 60.0 and later.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of a IndustriesManufacturingSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesManufacturingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableConnectedAssetSrvcsCmpnt>true</enableConnectedAssetSrvcsCmpnt>
  <enableIndManufacturing>false</enableIndManufacturing>
  <enableIndustriesMfgAccountForecast>false</enableIndustriesMfgAccountForecast>
  <enableIndustriesMfgAdvForecast>false</enableIndustriesMfgAdvForecast>
  <enableIndustriesMfgIAS>false</enableIndustriesMfgIAS>
  <enableIndustriesMfgProgram>false</enableIndustriesMfgProgram>
  <enableIndustriesMfgTargets>false</enableIndustriesMfgTargets>
  <enableMfgAgents>false</enableMfgAgents>
  <enableMfgAgentsExprcCloud>false</enableMfgAgentsExprcCloud>
  <enablePtnrLeadMgmtMappings>false</enablePtnrLeadMgmtMappings>
  <enableVehAndAstLending>true</enableVehAndAstLending>
  <enableVehAssetFinAddtnlCmpnts>true</enableVehAssetFinAddtnlCmpnts>
  <enableVehicleAndAssetFinance>true</enableVehicleAndAssetFinance>
</IndustriesManufacturingSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>IndustriesManufacturing</members>
    <name>Settings</name>
  </types>
  <version>47.0</version>
</Package>

```

