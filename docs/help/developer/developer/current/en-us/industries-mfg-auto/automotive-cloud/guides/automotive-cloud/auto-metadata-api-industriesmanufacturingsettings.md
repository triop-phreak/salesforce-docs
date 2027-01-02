---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb2a51a3df20ce2bb43fda5d666abcb8344ba01de6ad0602d5f122459b688369
title: IndustriesManufacturingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-metadata-api-industriesmanufacturingsettings.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-metadata-api-industriesmanufacturingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b07c6f4b637b6dd7ecec1dc86fe0f254e87ce8b7269680afd14c8bd3e44791da
products:
  - Automotive
---

# IndustriesManufacturingSettings

Represents the settings for enabling features like Partner Lead Management, Partner Performance Management, Partner Visit Management, and Fleet Management. You also get access to settings for enabling features like Advanced Account Forecasts, Account Forecasts, Account Manager Targets, Manufacturing Programs, and Sales Agreements.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field. In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesManufacturingSettings values are stored in a single file named IndustriesManufacturing.settings in the settings directory.

## Version

IndustriesManufacturingSettings components are available in API version 47.0 and later.

## Fields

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

### enablePartnerLeadManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Partner Lead Management feature is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 56.0 and later.
-   **Default value**: `false`

### enablePartnerPerformanceManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Partner Performance Management feature is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 56.0 and later.
-   **Default value**: `false`

### enablePartnerVisitManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Partner Visit Management feature is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 56.0 and later.
-   **Default value**: `false`

### enableFleetManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Fleet Management feature is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 59.0 and later.
-   **Default value**: `false`

### enableFundingWorkbench

-   **Field Type**: boolean
-   **Description**: Indicates whether the Funding Workbench feature of Automotive cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 66.0 and later.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of a IndustriesManufacturingSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesManufacturingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableIndustriesMfgAccountForecast>false</enableIndustriesMfgAccountForecast>
  <enableIndManufacturing>false</enableIndManufacturing>
  <enableIndustriesMfgTargets>false</enableIndustriesMfgTargets>
  <enableIndustriesMfgIAS>false</enableIndustriesMfgIAS>
  <enableIndustriesMfgAdvForecast>false</enableIndustriesMfgAdvForecast>
  <enableIndustriesMfgProgram>false</enableIndustriesMfgProgram>
  <enablePartnerLeadManagement>false</enablePartnerLeadManagement>
  <enablePartnerPerformanceManagement>false</enablePartnerPerformanceManagement>
  <enablePartnerVisitManagement>false</enablePartnerVisitManagement>
  <enableFleetManagement>false</enableFleetManagement>
  <enableFundingWorkbench>false</enableFundingWorkbench>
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
  <version>56.0</version>
</Package>

```

