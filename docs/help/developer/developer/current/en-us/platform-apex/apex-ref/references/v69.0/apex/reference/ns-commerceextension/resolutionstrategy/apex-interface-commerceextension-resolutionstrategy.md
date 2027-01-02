---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 958a53fbc461e499049bc0ed88529650ab7203a058bc725d9c62f269656cc468
title: ResolutionStrategy Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/resolutionstrategy/apex-interface-commerceextension-resolutionstrategy.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-commerceextension-resolutionstrategy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 234b44a8036be1782fd936b8b05e67d73d4ae23ba159533a5b4951e7c255e205
products:
  - Salesforce Platform
---

# ResolutionStrategy Interface

Interface for a resolution strategy.

## Namespace

[CommerceExtension](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commerceextension.md)

## Usage

When you implement this interface, you can register your apex class just like an extension provider class. Your class can then conditionally decide how to handle each extension invocation. You can delegate to a specific extension provider, you can execute default domain logic, or you can execute no logic at all.

-   **[ResolutionStrategy Methods](#resolutionstrategy-methods)**  

-   **[ResolutionStrategy Example Implementation](#resolutionstrategy-example-implementation)**  


## ResolutionStrategy Methods

The following are methods for `ResolutionStrategy`.

-   **[resolve()](#resolve)**  


    Returns a resolution object, which indicates how the resolution strategy was resolved. The resolution indicates whether default logic, extension provider logic, or no logic is executed.


### `resolve()`

Returns a resolution object, which indicates how the resolution strategy was resolved. The resolution indicates whether default logic, extension provider logic, or no logic is executed.

#### Signature

`public CommerceExtension.Resolution resolve()`

#### Return Value

Type: [CommerceExtension.Resolution](https://developer.salesforce.com/docs/platform/apex-ref/references/resolution/apex-class-commerceextension-resolution.md#resolution-class)

Resolution object that indicates how the resolution strategy was resolved.

## ResolutionStrategy Example Implementation

This is an example implementation of the `CommerceExtension.ResolutionStrategy` interface.


```apex
// This sample is for the situation when different tax behaviors need to be 
// implemented for different locales.
//
// These tax behaviors can be -
// 1. ResolutionState - EXECUTE_DEFAULT (the default Salesforce Internal Tax Api).
// 2. ResolutionState - EXECUTE_REGISTERED (extended or overridden implementations 
//    via the extension point from the default Salesforce Internal Tax Api)
// 3. ResolutionState - OFF (In this case, the default Salesforce Internal Tax Api 
//    will return an empty response).
//
// An Extension Provider is a custom apex class which extends or overrides the 
// default Salesforce Internal Tax Api.
//
// An Extension Resolver is a custom apex class which selects different resolution 
// states (EXECUTE_DEFAULT, EXECUTE_REGISTERED and OFF) for different locales 
// to execute respective implementations (Extension Providers or the Default 
// Salesforce Internal Tax Api).

// Your custom apex extension providers and the resolver must be registered with 
// the tax extension point and then the resolver must be registered and mapped to 
// the web store via appropriate setup.
//
// You can have as many Extension Providers registered as per your use case and 
// select them in your resolver for different locales.
//
// Please follow the corresponding salesforce documentation on how to use locales.
// For more information related to that, please see the corresponding documentation.

// This must implement the commercestoretax.TaxService class in order to be 
// processed by the tax service flow. It must also implement the 
// CommerceExtension.ResolutionStrategy in order to work as a extension resolver 
// and get the different locales and resolutions.
//
public with sharing class TaxServiceExtensionResolverSample 
    extends commercestoretax.TaxService 
    implements CommerceExtension.ResolutionStrategy {

    public CommerceExtension.Resolution resolve() {
        // The Sample Extension Provider registered with developer name as 
        // 'tax_extension_provider_for_us' will be selected for execution for en_US locale
        if (CommerceExtension.ExtensionInfo.getLocaleString() == 'en_US') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_us');
        }
        // The Sample Extension Provider registered with developer name as 
        // 'tax_extension_provider_for_canada' will be selected for execution for en_CA locale
        if (CommerceExtension.ExtensionInfo.getLocaleString() == 'en_CA') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_canada');
        }
        // The default Salesforce Internal Tax Api will return an empty response for German locale
        if (CommerceExtension.ExtensionInfo.getLocaleString() == 'de') {
            return new CommerceExtension.Resolution(
                CommerceExtension.ResolutionStates.OFF
            );
        }
        // The default Salesforce Internal Tax Api will be selected for execution for 
        // all other locales than US, Canada and Germany
        return new CommerceExtension.Resolution();
    }
}

```

