---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5513f016225d7e19eb52d21e65655d523e0fe0619b9a443d4195562e758020e8
title: CompanySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-companysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-companysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fde0f1ce24294a92af9c3c03e85651475eebf8a8c78635a2c21fc4b2243a323f
products:
  - Salesforce Platform
---

# CompanySettings

Represents global settings that affect multiple features in your organization.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CompanySettings values are stored in a single file named `Company.settings` in the `settings` directory of the corresponding package directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Company Profile Settings are available in API version 27.0 and later.

## Fields

### enableCustomFiscalYear

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 47.0
- **Description:** If a custom fiscal period is set up, this field is used to determine whether the custom fiscal period is used for forecasts. If `true`, the custom fiscal period is used. If `false` (default), standard periods are used.

### fiscalYear

- **Type:** [FiscalYearSettings](#fiscalyearsettings-type)
- **Required:** No
- **Description:** The organization’s fiscal year setting based on year and start month. Not available if Custom Fiscal Year or Forecasts (Classic) is enabled. When changing fiscal year settings, quotas and adjustments can be purged. For example changing your start month results in purging this data.

## FiscalYearSetting Type

Represents your organization’s fiscal year setting.

### Fields

#### fiscalYearNameBasedOn

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** This field is used to determine the fiscal year name. Valid values are `endingMonth` or `startingMonth`. For example, if your fiscal year starts in April 2012 and ends in March 2013, and this value is:
- **Possible values:**
  - **endingMonth** — , then 2013 is used for the fiscal year name.
  - **startingMonth** — , then 2012 is used for the fiscal year name.

#### startMonth

- **Type:** string
- **Required:** No
- **Description:** The month on which the fiscal year is based.

## FiscalYearSettings Type

### Fields

#### fiscalYearNameBasedOn

- **Type:** string
- **Required:** No

#### startMonth

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition — Fiscal Year Setting

A sample XML definition of a fiscal year setting is shown below. Note that this example is supported in API version 27.0 and later.

```
<?xml version="1.0" encoding="UTF-8"?>
<CompanySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <fiscalYear>
        <fiscalYearNameBasedOn>endingMonth</fiscalYearNameBasedOn>
        <startMonth>January</startMonth>
    </fiscalYear>
</CompanySettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

