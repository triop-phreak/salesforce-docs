---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24688e15d6c2a5213b2a0241a8063a401abe3889a64fc6e48428f6c96d85ba4a
title: AddressSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-addresssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-addresssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 539634d27111a71da8553f6129a90a57cda2d74501588ed309cb667d59c2658d
products:
  - Salesforce Platform
---

# AddressSettings

Represents the configuration of country/territory and state picklists. Use the AddressSettings component type to configure state and country/territory data in your organization so that you can convert text-based values into standard picklist values. To convert your state and country/territory values, from Setup, enter `State and Country/Territory Picklists` in the Quick Find box, then select **State and Country/Territory Picklists**.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AddressSettings values are stored in a single file named `Address.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 27.0.

## Fields

### countriesAndStates

- **Type:** [CountriesAndStates](#countriesandstates-type)
- **Required:** Yes

## CountriesAndStates Type

This complex metadata type represents valid definitions of states and countries/territories in picklists.

**note:** You can use the Metadata API to create new and edit existing states, countries, and territories in state and country/territory picklists. You can’t use the Metadata API to delete states, countries, or territories.

**note:** You can use the Metadata API to create new and edit existing states, countries, and territories in state and country/territory picklists. You can’t use the Metadata API to delete states, countries, or territories.

### Fields

#### countries

- **Type:** [Country[]](#country-type)
- **Required:** No
- **Description:** The countries and territories available in picklists.

## Country Type

This metadata type provides the definition for a country/territory in a picklist.

### Fields

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Determines whether the value is available in the API.

**important:** After you enable state and country/territory picklists in your Salesforce organization, you can’t set the `active` status to `false` .

#### integrationValue

- **Type:** string
- **Required:** Yes
- **Description:** A customizable text value that is linked to a state or country/territory code. Integration values for standard states, countries, and territories default to the full ISO-standard state, country, and territory names. Integration values function similarly to the API names of custom fields and objects. Configuring integration values allows integrations that you set up before enabling state and country/territory picklists to continue to work.

**important:** If you don’t specify integration values before enabling state and country/territory picklists in your organization, records use the default value provided by Salesforce. If you change integration values later, records created or updated from that point on use your edited values.

#### isoCode

- **Type:** string
- **Required:** Yes
- **Description:** The ISO-standard code populates this field when you issue a `retrieve()` call.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label is what users see in picklists in Salesforce.

#### orgDefault

- **Type:** boolean
- **Required:** Yes
- **Description:** Sets a country or territory as the default value for new records in the Salesforce organization.

#### standard

- **Type:** boolean
- **Required:** Yes
- **Description:** Standard states and countries are states and countries that are included with Salesforce. You can’t edit the `standard` attribute.

#### states

- **Type:** [State[]](#state-type)
- **Required:** No
- **Description:** The states or provinces that are part of the country or territory.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Makes the state, country, or territory available to users in Salesforce. States, countries, or territories that are `visible` must also be `active`.

## State Type

This metadata type provides the definition for a state in a picklist.

### Fields

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Determines whether the value is available in the API.

**important:** After you enable state and country/territory picklists in your Salesforce organization, you can’t set the `active` status to `false` .

#### integrationValue

- **Type:** string
- **Required:** Yes
- **Description:** A customizable text value that is linked to a state or country/territory code. Integration values for standard states, countries, and territories default to the full ISO-standard state, country, and territory names. Integration values function similarly to the API names of custom fields and objects. Configuring integration values allows integrations that you set up before enabling state and country/territory picklists to continue to work.

**important:** If you don’t specify integration values before enabling state and country/territory picklists in your organization, records use the default value provided by Salesforce. If you change integration values later, records created or updated from that point on use your edited values.

#### isoCode

- **Type:** string
- **Required:** Yes
- **Description:** The ISO-standard code populates this field when you issue a `retrieve()` call.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label is what users see in picklists in Salesforce.

#### standard

- **Type:** boolean
- **Required:** Yes
- **Description:** Standard states and countries are states and countries that are included with Salesforce. You can’t edit the `standard` attribute.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Makes the state, country, or territory available to users in Salesforce. States, countries, or territories that are `visible` must also be `active`.

## Declarative Metadata Sample Definition

The following is sample XML that configures state and country picklists for the United States and Canada for use in an organization. It also makes the country of Greenland available only in the API. This example is supported in API version 68.0.

```
<?xml version="1.0" encoding="UTF-8"?>
<AddressSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <countriesAndStates>
    <countries>
      <country>
        <active>true</active>
        <integrationValue>United States</integrationValue>
        <isoCode>US</isoCode>
        <label>United States</label>
        <orgDefault>true</orgDefault>
        <standard>true</standard>
        <states>
          <state>
            <active>true</active>
            <integrationValue>Alabama</integrationValue>
            <isoCode>AL</isoCode>
            <label>Alabama</label>
            <standard>true</standard>
            <visible>true</visible>
          </state>
          <state>
            <active>true</active>
            <integrationValue>Alaska</integrationValue>
            <isoCode>AK</isoCode>
            <label>Alaska</label>
            <standard>true</standard>
            <visible>true</visible>
          </state>
        </states>
        <visible>true</visible>
      </country>
      <country>
        <active>true</active>
        <integrationValue>Canada</integrationValue>
        <isoCode>CA</isoCode>
        <label>Canada</label>
        <orgDefault>false</orgDefault>
        <states>
          <state>
            <active>true</active>
            <integrationValue>Alberta</integrationValue>
            <isoCode>AB</isoCode>
            <label>Alberta</label>
             <standard>true</standard>
             <visible>true</visible>
          </state>
          <state>
            <active>true</active>
            <integrationValue>British Columbia</integrationValue>
            <isoCode>BC</isoCode>
            <label>British Columbia</label>
            <standard>true</standard>
            <visible>true</visible>
          </state>
        </states>
        <visible>true</visible>
      </country>
      <country>
        <active>true</active>
        <integrationValue>Greenland</integrationValue>
        <isoCode>GL</isoCode>
        <label>Greenland</label>
        <standard>true</standard>
        <visible>false</visible>
      </country>
    </countries>
  </countriesAndStates>
</AddressSettings>
```

## Salesforce CLI Usage

When working with the Salesforce CLI, use the metadata type `Settings:Address` to deploy or retrieve address settings.

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

