---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f69c9ccef7bcc803ea8c268ce9e811b05182921e936d782f04507e19a60fb669
title: FeatureParameterDate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-featureparameterdate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-featureparameterdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 951a2cb29995c4d7b9c3466758e4b73a47d22cbdf7a6fd47019f50a8488d94a2
products:
  - Salesforce Platform
---

# FeatureParameterDate

Represents a date feature parameter in the Feature Management App (FMA). Feature parameters let you drive app behavior and track activation metrics in subscriber orgs that install your package. This type extends the Metadata metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## File Suffix and Directory Location

FeatureParameterDate components have the suffix `.featureParameterDate`. The components are stored in the `featureParameters` folder, which contains components for all the feature parameter metadata types.

## Version

FeatureParameterDate components are available in API version 41.0 and later.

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

- **Field Type**: date
- **Description**: The default value for this feature parameter. You can reference this value in your code, just like you reference other values in a subscriber’s org.

## FeatureParameterDataFlowDirection

Represents the direction of the data flow between your License Management Org (LMO) and the customer’s org.

### FeatureParameterDataFlowDirection

- **Field Type**: string
- **Description**: After a package containing the components is installed, indicates whether the feature parameter’s value is editable in your License Management Org (LMO) and read-only in your customer’s org or the other way around.

  - `LmoToSubscriber`
  - `SubscriberToLmo`

## Declarative Metadata Sample Definition

The following is an example of a FeatureParameterDate component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<FeatureParameterDate xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataflowDirection>SubscriberToLmo</dataflowDirection>
    <masterLabel>Activation Date</masterLabel>
    <value>2017-10-23</value>
</FeatureParameterDate>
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
