---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 214c2f1ac8cf80f1cf3907f7420c56ea5c355180564fd2b2745403a5239b62f7
title: ProductDiscoverySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/metadata-types/meta-productdiscoverysettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-productdiscoverysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e223dc7bd3455156980340f1b8a0e3dde616aabcda4f5b108c6135577c96201
products:
  - Revenue Cloud
---

# ProductDiscoverySettings

Represents the settings for Product Discovery.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`ProductDiscoverySettings` values are stored in the `ProductDiscoverySettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

ProductDiscoverySettings components are available in API version 62.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableGuidedSelling`|boolean|Indicates whether guided product selection is enabled (`true`) or not (`false`). Using guided product selection, you can manage dynamic forms that assess user requirements and show relevant products. The default value is `false`. Available in API version 63.0 and later.|
|`enableProdDiscConstraintRules`|boolean|Indicates whether to enable the Constraint Rules Engine within Product Discovery (`true`) or not (`false`). The default value is `false`. If set to `true`, this setting activates constraint-based configuration rules so that the Constraint Rules Engine evaluates product selections during configuration. This step determines valid combinations based on defined constraints. Available in API version 67.0 and later.|
|`discoverProductsFlowNameOrgValue`|string|Name of the custom flow for browsing and adding products. If this field isn’t specified, the Discover Products flow is used for browsing and adding products. Available in API version 63.0 and later.|
|`prodDiscBrowseContextDefOrgValue`|string|Context definition that gets updated based on the user-selected options and provides summary data.|
|`prodDiscDefaultCatalogOrgValue`|string|Default catalog that determines the products to be displayed on the product list page. Available in API version 64.0 and later.|
|`prodDiscPricingEnabledOrgValue`|string|Indicates whether pricing is enabled (`true`) or not (`false`). The default value is `false`.|
|`prodDiscProcedureOrgValue`|string|Pricing procedure that calculates the list price.|
|`prodDiscQualEnabledOrgValue`|string|Indicates whether product qualification is enabled (`true`) or not (`false`). The default value is `false`.|
|`prodDiscQualificationOrgValue`|string|Qualification procedure that determines product eligibility.|

## Declarative Metadata Sample Definition

The following is an example of a ProductDiscoverySettings component.


```xml
<ProductDiscoverySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableGuidedSelling>true</enableGuidedSelling>
    <discoverProductsFlowNameOrgValue>revenue_products__DiscoverProducts</discoverProductsFlowNameOrgValue>
    <prodDiscPricingEnabledOrgValue>true</prodDiscPricingEnabledOrgValue>
    <prodDiscQualEnabledOrgValue>true</prodDiscQualEnabledOrgValue>
    <prodDiscProcedureOrgValue>PricingProcedure</prodDiscProcedureOrgValue>
    <prodDiscQualificationOrgValue>QualificationProcedure</prodDiscQualificationOrgValue>
    <prodDiscBrowseContextDefOrgValue>BrowseContextDefinition</prodDiscBrowseContextDefOrgValue>
</ProductDiscoverySettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ProductDiscovery</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

