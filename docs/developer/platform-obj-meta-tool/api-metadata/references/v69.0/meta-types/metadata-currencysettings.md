---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d2bb51fc9f3307642d20985be056ecd9d17868cc46205740071ea4a0d8a2cc6
title: CurrencySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-currencysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-currencysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b41110f0c67cbaa9da7c54554cc9bf3a2ac1e6978d17e2f8dd779279de0e87bc
products:
  - Salesforce Platform
---

# CurrencySettings

Represents an organization's currency settings, including turning on multiple currencies, configuring active currencies, setting the corporate currency, and enabling currency effective dates.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CurrencySettings values are stored in the `Currency.settings` file in the `settings` directory. The `.settings` files are different from other named components because there's only one settings file for each settings component.

## Version

Introduced in API version 47.0.

The `corporateCurrency` and `currency` fields, and the deploy behavior for `enableMultiCurrency`, are available in API version 68.0 and later.

## Fields

### corporateCurrency

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** The ISO 4217 code of the org's corporate currency, such as `USD` or `EUR`. The corporate currency's conversion rate is fixed at `1.0`; all other currencies are denominated against it. Setting this field in a deploy switches the org's corporate currency, which demotes the previously corporate currency and rebases conversion rates. The new corporate currency must already be registered in the org and be active. Has no effect unless `enableMultiCurrency` is `true`, either previously or in the same deploy.

### currency

- **Type:** [Currency[]](#currency-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** One or more currency entries. New currencies are inserted; entries that match an existing currency by `isoCode` update its `active`, `scale`, and `conversionRate` values. Has no effect unless `enableMultiCurrency` is `true`, either previously or in the same deploy. See Currency Fields.

### enableCurrencyEffectiveDates

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether effective dated currency is enabled (`true`) or not (`false`). This field has a default value of `false`. To enable this preference, `enableMultiCurrency` must be set to `true`

### enableCurrencySymbolWithMultiCurrency

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the currency symbol (`true`) or ISO code (`false`) displays in multi-currency orgs. This field has a default value of `false`. This field has no effect if `enableMultiCurrency` is set to `false`.

### enableMultiCurrency

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multiple currencies are enabled (`true`) or not (`false`). This field has a default value of `false`. Starting in API version 68.0, deploying `true` against an org that doesn't have multi-currency enabled turns on multi-currency for the org. Deploying `true` against an org that already has multi-currency enabled is a no-op. When multi-currency is turned on, the corporate currency is taken from `corporateCurrency` if provided in the same deploy; otherwise it defaults to the org's locale-derived currency.

**important:** Turning on multi-currency is irreversible. After you deploy `enableMultiCurrency=true` , the org can't return to single-currency operation through Metadata API. Deploying `enableMultiCurrency=false` against an org that has multi-currency enabled returns an error. See Considerations for Enabling Multiple Currencies for more information.

### isMultiCurrencyActivationAllowed

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 49.0 and later.
- **Description:** Regardless of the value in this field, a Salesforce admin can activate multiple currencies.

In API version 48.0 and earlier, if Customizable Forecasting was enabled, this field indicated whether Salesforce Customer Support could activate multiple currencies (`true`) or the feature couldn't be activated (`false`).

This field is only visible if multiple currencies are disabled. It has a default of `false` to provide an extra layer of protection against accidentally enabling multiple currencies when Customizable Forecasting was enabled. In API version 48.0 and earlier, customers with Customizable Forecasting enabled in their orgs had to contact Salesforce Customer Support to activate multiple currencies. Customers set this field to `true` when Salesforce Customer Support requested that they do so to validate their request to activate multiple currencies.

**note:** Customizable Forecasting was retired in Summer '20. Users can't access the Customizable Forecasting feature and its underlying data via the user interface or API. To predict sales revenue and quantities from your opportunity pipeline, use Salesforce Forecasting.

### isParenCurrencyConvDisabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether parenthetical currency conversion is disabled (`true`) or enabled (`false`). This field has a default value of `true`. When this field is set to `false`, Salesforce displays converted currency amounts to users whose personal currency differs from the currency of the record they're viewing.

## Currency Type

### Fields

#### active

- **Type:** boolean
- **Required:** No

#### conversionRate

- **Type:** double
- **Required:** No

#### isoCode

- **Type:** string
- **Required:** Yes

#### scale

- **Type:** int
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a CurrencySettings file that turns on multi-currency and seeds two currencies.

```
<?xml version="1.0" encoding="UTF-8"?>
<CurrencySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableMultiCurrency>true</enableMultiCurrency>
    <corporateCurrency>USD</corporateCurrency>
    <currency>
        <isoCode>USD</isoCode>
        <active>true</active>
        <conversionRate>1.0</conversionRate>
        <scale>2</scale>
    </currency>
    <currency>
        <isoCode>JPY</isoCode>
        <active>true</active>
        <conversionRate>110.0</conversionRate>
        <scale>0</scale>
    </currency>
    <enableCurrencyEffectiveDates>false</enableCurrencyEffectiveDates>
    <enableCurrencySymbolWithMultiCurrency>false</enableCurrencySymbolWithMultiCurrency>
    <isParenCurrencyConvDisabled>false</isParenCurrencyConvDisabled>
</CurrencySettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Currency</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Currency Fields

Represents one entry in the org's currency type list. Used as the element type of the `CurrencySettings.currency` collection. Available in API version 68.0 and later.

| Field Name | Field Type | Description |
| --- | --- | --- |
| `active` | boolean | Indicates whether this currency is available for users to assign to records (`true`) or not (`false`). Inactive currencies can't be set as the corporate currency. Defaults to `true` for new currencies. Optional. |
| `conversionRate` | double | The conversion rate from this currency to the corporate currency. Must be `1.0` if this entry is the corporate currency. Required for new currencies. |
| `isoCode` | string | The currency's ISO 4217 code, such as `USD`, `JPY`, or `EUR`. The code must be one of the ISO codes that Salesforce supports; an unsupported code returns an error. Required. |
| `scale` | int | The number of decimal places to use for this currency. Valid values are `0` through `6`. Optional. |

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

