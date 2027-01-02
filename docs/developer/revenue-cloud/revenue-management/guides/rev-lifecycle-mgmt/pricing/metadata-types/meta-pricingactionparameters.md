---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2e12d6f2b5218c557b67bdb8491e00de781e3d91b9160342016cf31cc7f1927
title: PricingActionParameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/metadata-types/meta-pricingactionparameters.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-pricingactionparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d9ca7d6e88248b9624d6fed25b598e4e58313932497e64eac8b64331ec1eaf
products:
  - Revenue Cloud
---

# PricingActionParameters

Represents the pricing action that's associated with a context definition and pricing procedure.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

PricingActionParameters components have the suffix `.pricingActionParameters` and are stored in the `pricingActionParameters` folder.

## Version

PricingActionParameters components are available in API version 60.0 and later.

## Special Access Rules

This metadata type is available with Salesforce Pricing.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`contextDefinition`|string|Required. Context definition record that's associated with the pricing action.|
|`contextMapping`|string|Required. Context mapping record that's associated with the pricing action.|
|`developerName`|string|Required. Unique name of the pricing action parameter record. The name must begin with a letter and use only alphanumeric characters and underscores. The name must not include spaces, end with an underscore, or have two consecutive underscores.|
|`effectiveFrom`|dateTime|Required. Date and time from when the pricing action becomes effective.|
|`effectiveTo`|dateTime|Date and time till when the pricing action is in effect.|
|`masterLabel`|string|Required. Master label of the pricing action parameter.|
|`objectName`|string|Name of the object that's associated with the pricing action. Valid values are `Case`, `Contract`, `Opportunity`, `Order`, `Quote`, `SalesAgreement`, or `WorkOrder`.|
|`pricingProcedure`|string|Pricing procedure record that's associated with this pricing action.|

## Declarative Metadata Sample Definition

The following is an example of a PricingActionParameters component.


```xml
<PricingActionParameters xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>CMEDefaultActionParameters</developerName>
    <objectName>ORDER</objectName>
    <pricingProcedure>PP</pricingProcedure>
    <effectiveFrom>2024-04-08T07:32:00.000Z</effectiveFrom>
    <effectiveTo>2024-04-11T07:32:00.000Z</effectiveTo>
    <contextDefinition>SalesTransactionContext__stdctx</contextDefinition>
    <contextMapping>SalesAgreementEntitiesMapping</contextMapping>
    <masterLabel>PAP_test</masterLabel>
</PricingActionParameters>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PricingActionParameters</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

