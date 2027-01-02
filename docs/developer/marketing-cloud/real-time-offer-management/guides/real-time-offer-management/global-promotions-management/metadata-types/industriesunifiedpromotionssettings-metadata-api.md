---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 939189a2b3edc43e7469da50c8c6abfc21963ad1155ea416d240568b410554a1
title: IndustriesUnifiedPromotionsSettings Metadata Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/metadata-types/industriesunifiedpromotionssettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/industriesunifiedpromotionssettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd14dd8aa351c8526328a868c587aca79a4d63832d9359cee600ccd49714016a
products:
  - Marketing
---

# IndustriesUnifiedPromotionsSettings Metadata Type

Represents the configuration settings to set up Global Promotions Management.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed by using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesUnifiedPromotionsSettings values are stored in a single file named `IndustriesUnifiedPromotions.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

IndustriesUnifiedPromotionsSettings components are available in API version 60.0 and later.

## Fields

### enableGlblPrmtConstraintModel

-   **Field Type**: boolean
-   **Description**: Indicates whether the constraint model for Global Promotions Management is enabled (`true`) or disabled (`false`) in your org. When enabled, the system uses a constraint model to evaluate promotion eligibility and enforce promotion constraints. Available in API version 66.0 or later.
-   **Default value**: `false`

### enableGlobalPromotionsEvaluation

-   **Field Type**: boolean
-   **Description**: Indicates whether promotions evaluation is enabled (`true`) or disabled (`false`) in your org. When enabled, the system evaluates cart details and returns the adjusted price of the cart and line items after applying eligible promotions. Available in API version 65.0 or later.
-   **Default value**: `false`

### enableGlobalPromotionsForRevenueCloud

-   **Field Type**: boolean
-   **Description**: Indicates whether Global Promotions Management is enabled (`true`) or disabled (`false`) for Revenue Management in your org. Available in API version 66.0 or later.
-   **Default value**: `false`

### enableGlobalPromotionsProductCatalogManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether Product Catalog Management is enabled (`true`) or disabled (`false`) in your org. Available in API version 62.0 or later.
-   **Default value**: `false`

### enableUnifiedPromotions

-   **Field Type**: boolean
-   **Description**: Indicates whether Global Promotions Management is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `true`

## Declarative Metadata Sample Definition

The following is an example of a IndustriesGamificationSettings component.


```xml

<?xml version="1.0" encoding="UTF-8"?><IndustriesUnifiedPromotionsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableUnifiedPromotions>true</enableUnifiedPromotions>
    <enableGlobalPromotionsProductCatalogManagement>true</enableGlobalPromotionsProductCatalogManagement>
    <enableGlobalPromotionsEvaluation>true</enableGlobalPromotionsEvaluation>
    <enableGlobalPromotionsForRevenueCloud>true</enableGlobalPromotionsForRevenueCloud>
    <enableUnifiedPromotions>true</enableUnifiedPromotions>
</IndustriesUnifiedPromotionsSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>IndustriesUnifiedPromotions</members>
    <name>Settings</name>
  </types>
  <version>XX.X</version>
</Package>

```

Where `XX.X` is the latest API version.

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

