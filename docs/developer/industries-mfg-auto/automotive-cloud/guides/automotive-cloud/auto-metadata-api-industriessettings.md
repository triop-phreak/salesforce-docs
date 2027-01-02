---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5312e6d2966acf1e9d92e8f4df48bd9d214157d387d147e34a2125ea23314d
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-metadata-api-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-metadata-api-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a9ec4f0226d09fa01f908e7ca4a5a62d524ff656be11276689e15253be12cce
products:
  - Automotive
---

# IndustriesSettings

Represents the settings for enabling features like Criteria-Based Search and Filter that’s used for vehicle inventory visibility.

This type extends the [Metadata](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-metadata-api-types.md) metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-metadata-api-settings.md) for more details.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings are available in API version 47.0 and later.

## Special Access Rules

Settings are specific to an industry vertical and are only available to customers with org editions where the vertical is enabled.

## Fields for Automotive Cloud

### enableCriteriaBasedSearchAndFilter

-   **Field Type**: boolean
-   **Description**: Indicates whether Criteria-Based Search and Filter is enabled (`true`) or disabled (`false`) for your org. This field is available in editions where Automotive Cloud is enabled.
-   **Default value**: `false`

### enableAppraisalMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether Appraisal Management is enabled (`true`) or disabled (`false`) for your org.. This field is available in editions where Automotive Cloud is enabled and from API version 63.0 and later.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of an Industries.Settings metadata component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCriteriaBasedSearchAndFilter>true</enableCriteriaBasedSearchAndFilter>
    <enableAppraisalMgmt>true</enableAppraisalMgmt>
</IndustriesSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Industries</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

