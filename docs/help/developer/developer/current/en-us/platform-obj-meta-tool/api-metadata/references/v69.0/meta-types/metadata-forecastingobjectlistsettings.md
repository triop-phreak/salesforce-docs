---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d9951299e8ed10d52e5907982cab0dd850a16f2656641a01621fc6ac9c2c094
title: ForecastingObjectListSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-forecastingobjectlistsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-forecastingobjectlistsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fc35dc9788d6e48fb182cd01c482808a863e8dd8b89343452b354b80f2fdb2d
products:
  - Salesforce Platform
---

# ForecastingObjectListSettings

Represents an org’s forecasting object list settings. Use these settings to control which object types and field types appear in the list of object details on the forecasts page. For example, pipeline forecasts use the Opportunity object, and the object list settings specify which fields from that object are available in the opportunity list section of the forecasts page.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ForecastingObjectListSettings values are stored in the `ForecastingObjectList.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 52.0.

**note:** The information in this topic applies only to forecast types created in Summer ’21 and later.

## Fields

### forecastingTypeObjectListSettings

- **Type:** [ForecastingTypeObjectListSettings[]](#forecastingtypeobjectlistsettings-type)
- **Required:** No
- **Description:** For each forecast type, specifies the information that is displayed in the list of object details that roll up into the forecasts. For example, the list of opportunities rolls up into opportunity-based forecasts.

## ForecastingObjectListLabelMapping Type

Represents an org’s forecasting type object list label mapping.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Object field’s API name.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Object field’s name in the object detail list on the forecasts page.

## ForecastingObjectListSelectedSettings Type

Represents an org’s forecasting type object list selected settings.

### Fields

#### field

- **Type:** string[]
- **Required:** No
- **Description:** Object field’s API name.

## ForecastingObjectListUnselectedSettings Type

Represents an org’s forecasting type object list unselected settings.

### Fields

#### field

- **Type:** string[]
- **Required:** No
- **Description:** Object field’s API name.

## ForecastingTypeObjectListSettings Type

Represents an org’s forecasting type object list settings.

### Fields

#### forecastingObjectListLabelMappings

- **Type:** [ForecastingObjectListLabelMapping[]](#forecastingobjectlistlabelmapping-type)
- **Required:** No
- **Description:** Mapping of labels with each field displayed as a column in the object detail list on the forecasts page.

#### forecastingObjectListSelectedSettings

- **Type:** [ForecastingObjectListSelectedSettings](#forecastingobjectlistselectedsettings-type)
- **Required:** Yes
- **Description:** Specifies the object fields that are used as columns in the object detail list on the forecasts page.

#### forecastingObjectListUnselectedSettings

- **Type:** [ForecastingObjectListUnselectedSettings](#forecastingobjectlistunselectedsettings-type)
- **Required:** Yes
- **Description:** Lists the object fields that are available but not currently used as columns in the object detail list on the forecasts page. Changes to `forecastingObjectListSelectedSettings` field are reflected in this field.

#### forecastingTypeDeveloperName

- **Type:** string
- **Required:** Yes
- **Description:** Developer name of the forecast type that these object list settings apply to.

## Declarative Metadata Sample Definition

The following is an example of the ForecastingObjectListSettings.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<ForecastingObjectListSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <forecastingTypeObjectListSettings>
        <forecastingObjectListLabelMappings>
            <field>CREATEDBY_USER.ALIAS</field>
            <label>Created By Alias</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.AMOUNT</field>
            <label>Amount</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.CLOSE_DATE</field>
            <label>Close Date</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.TYPE</field>
            <label>Type</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.CREATED_DATE</field>
            <label>Created Date</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.LAST_UPDATE</field>
            <label>Last Modified Date</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.LEAD_SOURCE</field>
            <label>Lead Source</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.EXP_AMOUNT</field>
            <label>Expected Revenue</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.CLOSED</field>
            <label>Closed</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.WON</field>
            <label>Won</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>00Nxx000001G2W0</field>
            <label>CustomOppCurr</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>CORE.USERS.ALIAS</field>
            <label>Opportunity Owner Alias</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.PROBABILITY</field>
            <label>Probability (%)</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.LAST_ACTIVITY</field>
            <label>Last Activity</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.FISCAL_QUARTER</field>
            <label>Fiscal Quarter</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>00Nxx000001G8GS</field>
            <label>TaraTestOppCurr</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>DESCRIPTION</field>
            <label>Description</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.FISCAL_PERIOD</field>
            <label>Fiscal Period</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>FULL_NAME</field>
            <label>Owner Full Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.NEXT_STEP</field>
            <label>Next Step</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>UPDATEDBY_USER.ALIAS</field>
            <label>Last Modified By Alias</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.STAGE_NAME</field>
            <label>Stage</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>CONTRACT.NAME</field>
            <label>Contract Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.QUANTITY</field>
            <label>Quantity</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>SPLITAMOUNT</field>
            <label>Forecasted Amount</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.NAME</field>
            <label>Opportunity Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>CORE.USERS.LAST_NAME</field>
            <label>Owner Last Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.FISCAL_YEAR</field>
            <label>Fiscal Year</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>TERR2_NAME</field>
            <label>Territory Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>CORE.USERS.FIRST_NAME</field>
            <label>Owner First Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>ACCOUNT.SITE</field>
            <label>Account Site</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>ACCOUNT.NAME</field>
            <label>Account Name</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>OPPORTUNITY.PRIVATE</field>
            <label>Private</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>TERR2_DESC</field>
            <label>Territory Description</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>CONTRACT.CONTRACT_NUMBER</field>
            <label>Contract Number</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListLabelMappings>
            <field>FORECAST_CATEGORY</field>
            <label>Forecast Category</label>
        </forecastingObjectListLabelMappings>
        <forecastingObjectListSelectedSettings>
            <field>OPPORTUNITY.NAME</field>
        </forecastingObjectListSelectedSettings>
        <forecastingObjectListUnselectedSettings>
            <field>ACCOUNT.NAME</field>
            <field>CONTRACT.CONTRACT_NUMBER</field>
            <field>CONTRACT.NAME</field>
            <field>OPPORTUNITY.STAGE_NAME</field>
            <field>FORECAST_CATEGORY</field>
            <field>OPPORTUNITY.CLOSE_DATE</field>
            <field>OPPORTUNITY.AMOUNT</field>
            <field>CORE.USERS.ALIAS</field>
            <field>CORE.USERS.FIRST_NAME</field>
            <field>CORE.USERS.LAST_NAME</field>
            <field>FULL_NAME</field>
            <field>OPPORTUNITY.PROBABILITY</field>
            <field>DESCRIPTION</field>
            <field>OPPORTUNITY.EXP_AMOUNT</field>
            <field>OPPORTUNITY.LEAD_SOURCE</field>
            <field>OPPORTUNITY.NEXT_STEP</field>
            <field>OPPORTUNITY.PRIVATE</field>
            <field>OPPORTUNITY.QUANTITY</field>
            <field>OPPORTUNITY.TYPE</field>
            <field>UPDATEDBY_USER.ALIAS</field>
            <field>CREATEDBY_USER.ALIAS</field>
            <field>OPPORTUNITY.CLOSED</field>
            <field>OPPORTUNITY.WON</field>
            <field>ACCOUNT.SITE</field>
            <field>OPPORTUNITY.FISCAL_YEAR</field>
            <field>OPPORTUNITY.FISCAL_QUARTER</field>
            <field>OPPORTUNITY.FISCAL_PERIOD</field>
            <field>OPPORTUNITY.LAST_ACTIVITY</field>
            <field>OPPORTUNITY.CREATED_DATE</field>
            <field>OPPORTUNITY.LAST_UPDATE</field>
            <field>SPLITAMOUNT</field>
            <field>00Nxx000001G2W0</field>
            <field>00Nxx000001G8GS</field>
            <field>TERR2_NAME</field>
            <field>TERR2_DESC</field>
        </forecastingObjectListUnselectedSettings>
        <forecastingTypeDeveloperName>OpportunityLineItemRevenue</forecastingTypeDeveloperName>
    </forecastingTypeObjectListSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the ForecastingObjectListSettingsSettings settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>ForecastingObjectListSettings</members>
 <name>Settings</name>
	</types>
	<version>52.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

