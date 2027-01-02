---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd88757de1963f6753390bb2f784b38b83b9ea887933198f72e3a04e8486cc87
title: LanguageSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-languagesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-languagesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14b8aea0aaef58aa478ec4daa2d22a44124647bb888758240c0e13f1b36f5e83
products:
  - Salesforce Platform
---

# LanguageSettings

Represents an organization’s language settings. Language settings control end-user language selection, locale formats, and translation options.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LanguageSettings values are stored in the `Language.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### displayedLanguages

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** A comma-separated list of Salesforce language locale codes to display, such as `en_US, fr, de, ja`. The order of the codes determines the order in which languages appear in the list, matching the language order setting in the UI. Specify `all` to display all languages available to the org. If omitted, the existing configuration doesn't change.

### enableCanadaIcuFormat

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the ICU format is enabled for the en_CA locale (`true`) or not (`false`). This field has a default value of `true` for orgs created in API version 47.0 and later. Orgs created prior to API version 47.0 have a default of `false`.

### enableDataTranslation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether data translation is enabled (`true`) or not (`false`). This field has a default value of `false`.

### enableEndUserLanguages

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether end-user languages are enabled (`true`) or not (`false`). This field has a default value of `false`.

### enableICULocaleDateFormat

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether date and currency are formatted with the International Components for Unicode (`true`) or not (`false`). This field has a default value of `true` for orgs created in API version 47.0 and later. Orgs created prior to API version 47.0 have a default of `false`.

See [Go Global with New International Locale Formats](https://help.salesforce.com/articleView?id=icu_migration_overview.htm) for more information.

### enableLanguageExtensionPackage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Version:** Beta.
- **Description:** Indicates whether the org has enabled language extension packages (`true`) or not (`false`). Language extension packages contain translations of components in other packages. This field has a default value of `false`.

**note:** enableLanguageExtensionPackage (beta) is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory . Use of this pilot or beta service is at the Customer's sole discretion.

### enableLocaleInsensitiveFiltering

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether users can filter query results, regardless of the locale or language associated with the user (`true`) or if they can’t filter results (`false`). This field has a default value of `false`.

### enableLocalNamesForStdObjects

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether local name fields can be defined for standard objects (`true`) or not (`false`). This field has a default value of `false`.

### enablePlatformLanguages

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether platform-only languages are enabled (`true`) or not (`false`). This field has a default value of `false`. Setting this field to `true` also sets `enableEndUserLanguages``true`.

### enableTranslationWorkbench

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Translation Workbench is enabled (`true`) or not (`false`). This field has a default value of `false`.

### enableTranslationWorkbenchConnectAPI

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the Translation Workbench Connect REST API is enabled (`true`) or not (`false`). This field has a default value of `false`.

### useLanguageFallback

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether translation follows the language fallback rule (`true`) or returns the primary label (`false`). This field has a default value of `true`.

## Declarative Metadata Sample Definition

The following is an example of a LanguageSettings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LanguageSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <displayedLanguages>en_US,fr,de,ja</displayedLanguages>
    <enableCanadaIcuFormat>true</enableCanadaIcuFormat>
    <enableDataTranslation>false</enableDataTranslation>
    <enableEndUserLanguages>true</enableEndUserLanguages>
    <enableICULocaleDateFormat>true</enableICULocaleDateFormat>
    <enableLocalNamesForStdObjects>false</enableLocalNamesForStdObjects>
    <enablePlatformLanguages>false</enablePlatformLanguages>
    <enableTranslationWorkbench>true</enableTranslationWorkbench>
    <useLanguageFallback>true</useLanguageFallback>
</LanguageSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/​metadata">
    <types>
        <members>Language</members>
        <name>Settings</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

