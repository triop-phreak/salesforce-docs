---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38d627ff832e3ebfa10a865c8fcd808b4cc563b95c1c100eeee147a943204541
title: RegisteredExternalService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-registeredexternalservice.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-registeredexternalservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31b6c8c4c7a3118d64a06c4a8022850599f78cd7f3cce8da5ca526c8a4b7a919
products:
  - Salesforce Platform
---
# RegisteredExternalService

Represents a registered external service, which provides an extension or integration.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RegisteredExternalService components have the suffix `.registeredExternalService` and are stored in the `registeredExternalServices` folder.

## Version

Introduced in API version 49.0.

## Special Access Rules

This metadata type is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### configUrl

- **Type:** string
- **Required:** No
- **Description:** Link to the configuration page for the integration.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the external service provider.

### documentationUrl

- **Type:** string
- **Required:** No
- **Description:** Link to documentation for the registered external service.

### extensionPointName

- **Type:** ExtensionPointName (enumeration of type string)
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Name of an extension point.

### externalServiceProvider

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of an Apex class functioning as a provider. The Apex class can either implement one of the following interfaces:

- sfdc_checkout.CartInventoryValidation
- sfdc_checkout.CartPriceCalculations
- sfdc_checkout.CartShippingCharges
- sfdc_checkout.CartTaxCalculations

or the Apex class can extend one of the base classes for an extension. See [Available Extensions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/available-extensions.html).

### externalServiceProviderType

- **Type:** RegistryProviderType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of external service provider. For an extension, you set the type to `Extension`, and you specify an `extensionPointName`. For example, for a Pricing Cart Calculator extension, you specify `Commerce_Domain_Pricing_CartCalculator` as the `extensionPointName`. For an integration, you set the type to one of the other possible values, such as `Price`, and you omit `extensionPointName`.

### iconUri

- **Type:** string
- **Required:** No
- **Description:** URI of icon for the extension provider.

### isApplication

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the extension provider is contained within a managed package.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the RegisteredExternalService.

## Declarative Metadata Sample Definition

The following is an example of a RegisteredExternalService component.

```
<?xml version="1.0" encoding="UTF-8"?>
<RegisteredExternalService xmlns="http://soap.sforce.com/2006/04/metadata">
    <externalServiceProvider>TaxSample</externalServiceProvider>
    <externalServiceProviderType>Tax</externalServiceProviderType>
    <documentationUrl>http://sample.com/doc</documentationUrl>
    <configUrl>http://sample.com/config</configUrl>
    <masterLabel>TaxService</masterLabel>
    <isProtected>false</isProtected>
</RegisteredExternalService>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>TaxSample</members>
        <name>ApexClass</name>
    </types>
    <types>
        <members>TaxService</members>
        <name>RegisteredExternalService</name>
    </types>
    <version>60.0</version>
</Package>
```

