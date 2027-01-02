---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8156d94a3fa814bd0b5d9f71c31b968a6564477bd485a9742700f54a464dc7a
title: QuoteSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-quotesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-quotesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dee4fd4408cc2e8f50f5327d1fdd6de53132993fdbf1daec374756167101a030
products:
  - Salesforce Platform
---
# QuoteSettings

Represents an org’s quotes settings, such as enabling quotes or creating quotes without an associated opportunity.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

QuoteSettings values are stored in a single file named `Quote.settings` in the `settings` directory of the corresponding package directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 28.0.

## Fields

### enableQuote

- **Type:** boolean
- **Required:** Yes
- **Description:** When set to `true`, users can access Quotes.

### enableQuotesWithoutOppEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** When set to `true`, users can create quotes independently of an opportunity. For example, a user can create a quote for budgeting purposes, before creating the Opportunity. Default value is `false`.

When set to `false`, users can only create quotes from an Opportunity. Before setting to `false`, delete any quotes that do not have opportunities.

## Declarative Metadata Sample Definition

The following is an example of the package file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Quote</members>
        <name>Settings</name>
    </types>
    <version>28.0</version>
</Package>
```

The package file references the following Quote.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<QuoteSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableQuote>true</enableQuote>
    <enableQuotesWithoutOppEnabled>true</enableQuotesWithoutOppEnabled>
</QuoteSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

