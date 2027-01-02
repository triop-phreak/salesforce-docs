---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27b5fed937f2512963fa9dcfecdccd7b131deb6f454d8e0d5e75ed52c7b67553
title: ProcedureOutputResolution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/metadata-types/meta-procedureoutputresolution.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-procedureoutputresolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0632638e4b8604af76fd16f7b5e5b82bbdc9e8b8ea58a1db0842a50ceb10f4d3
products:
  - Revenue Cloud
---

# ProcedureOutputResolution

Represents the pricing resolution for a pricing element determined by using strategy name and formula.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ProcedureOutputResolution components have the suffix `.procedureOutputResolution` and are stored in the `procedureOutputResolution` folder.

## Version

ProcedureOutputResolution components are available in API version 63.0 and later.

## Special Access Rules

This metadata type is available with Salesforce Pricing.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`developerName`|string|Required. API name of the procedure output resolution.|
|`formula`|string|Required. Stores the encoded formula as text.|
|`isActive`|boolean|Required. Indicates whether the strategy is active (`true`) or not (`false`).|
|`isInternal`|boolean|Reserved for internal use.|
|`masterLabel`|string|Required. A user-friendly name for the procedure output resolution, which is defined when the ProcedureOutputResolution record is created.|
|`pricingElement`|string|Required. Pricing element on which the procedure output resolution is defined.|

## Declarative Metadata Sample Definition

Here's an example of a ProcedureOutputResolution component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<ProcedureOutputResolution xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>ProcedureOutputResolution</developerName>
    <isActive>false</isActive>
    <isInternal>false</isInternal>
    <masterLabel>Procedure Output Resolution</masterLabel>
    <pricingElement>ListPrice</pricingElement>
    <formula>MAX(ListPrice)</formula>
</ProcedureOutputResolution>
```

Here's an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ProcedureOutputResolution</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

