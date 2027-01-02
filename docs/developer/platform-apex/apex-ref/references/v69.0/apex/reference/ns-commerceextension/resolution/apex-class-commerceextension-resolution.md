---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dababdf999ba8ded0c15d4b899868c5bcd377a4e239e642df6b7f9217a6f7b6a
title: Resolution Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/resolution/apex-class-commerceextension-resolution.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commerceextension-resolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b944bb78a72e045714a30b1cd9892620c3d9da5ac51f0c075b6d87f5a2a44a83
products:
  - Salesforce Platform
---

# Resolution Class

Resolution of a resolution strategy, which conditionally invokes default domain logic, logic provided by an extension provider, or no logic.

## Namespace

[CommerceExtension](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commerceextension.md)

## Example


```apex
public with sharing class TaxServiceExtensionResolverSample extends commercestoretax.TaxService implements CommerceExtension.ResolutionStrategy {
    public CommerceExtension.Resolution resolve() {
        // The Sample Extension Provider registered with developer name as 'tax_extension_provider_for_us' will be selected for execution for en_US locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'en_US') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_us');
        }
        // The Sample Extension Provider registered with developer name as 'tax_extension_provider_for_canada' will be selected for execution for en_CA locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'en_CA') {
            return new CommerceExtension.Resolution('tax_extension_provider_for_canada');
        }
        // The default Salesforce Internal Tax Api will return an empty response for German locale
        if(CommerceExtension.ExtensionInfo.getLocaleString() == 'de') {
            return new CommerceExtension.Resolution(CommerceExtension.ResolutionStates.OFF);
        }
        // The default Salesforce Internal Tax Api will be selected for execution for all other locales than US, Canada and Germany
        return new CommerceExtension.Resolution();
    }
}
```

-   **[Resolution Constructors](#resolution-constructors)**  

-   **[Resolution Methods](#resolution-methods)**  


## Resolution Constructors

The following are constructors for `Resolution`.

-   **[Resolution(resolutionState)](#resolutionresolutionstate)**  


    Constructor that takes a CommerceExtension.ResolutionStates object as an argument.

-   **[Resolution(providerName)](#resolutionprovidername)**  


    Constructor that takes the name of an extension provider as an argument.

-   **[Resolution()](#resolution)**  


    Default constructor for the Resolution class.


### `Resolution(resolutionState)`

Constructor that takes a CommerceExtension.ResolutionStates object as an argument.

#### Signature

`public Resolution(CommerceExtension.ResolutionStates resolutionState)`

#### Parameters

-   **_resolutionState_**:

    Type: [CommerceExtension.ResolutionStates](https://developer.salesforce.com/docs/platform/apex-ref/references/resolutionstates/apex-enum-commerceextension-resolutionstates.md)

    Resolution state.


### `Resolution(providerName)`

Constructor that takes the name of an extension provider as an argument.

#### Signature

`public Resolution(String providerName)`

#### Parameters

-   **_providerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the extension provider.


### `Resolution()`

Default constructor for the Resolution class.

#### Signature

`public Resolution()`

## Resolution Methods

The following are methods for `Resolution`.

-   **[getProviderName()](#getprovidername)**  


    Returns the name of an extension provider.

-   **[getResolutionState()](#getresolutionstate)**  


    Returns the resolution state of the resolution.


### `getProviderName()`

Returns the name of an extension provider.

#### Signature

`public String getProviderName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of an extension provider.

### `getResolutionState()`

Returns the resolution state of the resolution.

#### Signature

`public CommerceExtension.ResolutionStates getResolutionState()`



#### Return Value

Type: [CommerceExtension.ResolutionStates](https://developer.salesforce.com/docs/platform/apex-ref/references/resolutionstates/apex-enum-commerceextension-resolutionstates.md)

Resolution state of the resolution.

