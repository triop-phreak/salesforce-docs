---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdd1f37f90dea55693f4c2099ebd603a94cd3f86beb7fada06a7024ac27857d3
title: ExtensionInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/extensioninfo/apex-class-commerceextension-extensioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commerceextension-extensioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6230ffe4f1b048e2b2ff28ad6c85437f44f90240858422a13261a98b7fd27c9
products:
  - Salesforce Platform
---

# ExtensionInfo Class

Contains static methods to expose extension-related context information.

## Namespace

[CommerceExtension](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commerceextension.md)

## Example


```apex
public with sharing class TaxServiceExtensionResolverSample extends commercestoretax.TaxService implements CommerceExtension.ResolutionStrategy {
    public CommerceExtension.Resolution resolve() {
        // The Sample Extension Provider registered with developer name as
        // 'tax_extension_provider_for_us' will be selected for execution for en_US locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'en_US') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_us');
        }
        // The Sample Extension Provider registered with developer name as
        // 'tax_extension_provider_for_canada' will be selected for execution for en_CA locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'en_CA') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_canada');
        }
        // The default Salesforce Internal Tax Api will return an empty response for German locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'de') {
            return new CommerceExtension.Resolution(CommerceExtension.ResolutionStates.OFF);
        }
        // The default Salesforce Internal Tax Api will be selected for execution for
        // all other locales than US, Canada and Germany
        return new CommerceExtension.Resolution();
    }
}
```

-   **[ExtensionInfo Methods](#extensioninfo-methods)**  


## ExtensionInfo Methods

The following are methods for `ExtensionInfo`.

-   **[getClientApiVersion()](#getclientapiversion)**  


    Returns the version number of the Client API for the extension context.

-   **[getCustomParameterField(fieldName)](#getcustomparameterfieldfieldname)**  


    Returns a custom parameter field value, if available, for the extension context.

-   **[getLocaleString()](#getlocalestring)**  


    Returns the locale for the extension context.

-   **[isCustomParametersAvailable()](#iscustomparametersavailable)**  


    Indicates whether custom parameters are available for the extension context.


### `getClientApiVersion()`

Returns the version number of the Client API for the extension context.

#### Signature

`public static Double getClientApiVersion()`

#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

Version number of the Client API for the extension context.

### `getCustomParameterField(fieldName)`

Returns a custom parameter field value, if available, for the extension context.

#### Signature

`public static String getCustomParameterField(String fieldName)`

#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Custom parameter field name.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Custom parameter field value for the extension context.

### `getLocaleString()`

Returns the locale for the extension context.

#### Signature

`public static String getLocaleString()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Locale for the extension context.

### `isCustomParametersAvailable()`

Indicates whether custom parameters are available for the extension context.

#### Signature

`public static Boolean isCustomParametersAvailable()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

Value indicating if custom parameters are available in the extension context (`true`) or not (`false`).

