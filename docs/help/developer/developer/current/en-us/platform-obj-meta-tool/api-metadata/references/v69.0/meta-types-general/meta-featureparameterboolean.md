---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6f8a690a0adf5f49444c7f931b603b871ff1f31c8500e8fa44094207bc93bf0
title: FeatureParameterBoolean
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/meta-featureparameterboolean.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-featureparameterboolean.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ce72e11b9a689d562a987b2c5eb28e49853fe6abf8da8131c2b3c7da9db7a2
products:
  - Salesforce Platform
---

# FeatureParameterBoolean

Represents a boolean feature parameter in the Feature Management App (FMA). Feature parameters let you drive app behavior and track activation metrics in subscriber orgs that install your package. This type extends the Metadata metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## File Suffix and Directory Location

FeatureParameterBoolean components have the suffix `.featureParameterBoolean`. The components are stored in the `featureParameters` folder, which contains components for all the feature parameter metadata types.

## Version

FeatureParameterBoolean components are available in API version 41.0 and later.

## Special Access Rules

Available to package developers who have access to the Feature Management App (FMA). For details, see [Manage Features](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-fma-manage-features.html) in the _Second-Generation Managed Packaging Developer Guide_.

## Fields

### dataFlowDirection

- **Field Type**: [FeatureParameterDataFlowDirection](#featureparameterdataflowdirection)
- **Description**: After a package containing the components is installed, indicates whether the feature parameter’s value is editable in your License Management Org (LMO) and read-only in your customer’s org or the other way around.

### masterLabel

- **Field Type**: string
- **Description**: The feature parameter name that appears in the user interface.

### value

- **Field Type**: boolean
- **Description**: The default value for this feature parameter. You can reference this value in your code, just like you reference other values in a subscriber’s org.

## FeatureParameterDataFlowDirection

Represents the direction of the data flow between your License Management Org (LMO) and the customer’s org.

### FeatureParameterDataFlowDirection

- **Field Type**: string
- **Description**: After a package containing the components is installed, indicates whether the feature parameter’s value is editable in your License Management Org (LMO) and read-only in your customer’s org or the other way around.

  - `LmoToSubscriber`
  - `SubscriberToLmo`

## Declarative Metadata Sample Definition

The following is an example of a FeatureParameterBoolean component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<FeatureParameterBoolean xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataflowDirection>SubscriberToLmo</dataflowDirection>
    <masterLabel>Budget Tracking Enabled</masterLabel>
    <value>false</value>
</FeatureParameterBoolean>
```

The following is an example `package.xml` that references the previous definition (and the definitions for the other feature parameter types).



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>FeatureParameterBoolean</name>
    </types>
    <types>
        <members>*</members>
        <name>FeatureParameterDate</name>
    </types>
    <types>
        <members>*</members>
        <name>FeatureParameterInteger</name>
    </types>
    <version>41.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
