---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eda4bbbbe2405d1cc2dca0c4800119531ea070a5cf3c95233c5abb216682017c
title: ConfigurationOptionsInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/configurationoptionsinput/apex-class-placequote-configurationoptionsinput.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-configurationoptionsinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a24537a67507cf6c3695a545251e461ce64c1e31876c14d94640731d936d3b9c
products:
  - Revenue Cloud
---

# ConfigurationOptionsInput Class

Contains methods and properties to set the configuration options for the input to the product configurator.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

## Usage

This class holds the required details of the product configuration input. Set the class properties to enable default configuration, execution of configuration rules, and validation of the product catalog. Use these class properties as an input to the [PlaceQuoteRLMApexProcessor](https://developer.salesforce.com/docs/revenue/revenue-management/placequoterlmapexprocessor/apex-class-placequote-placequoterlmapexprocessor.md#placequoterlmapexprocessor-class) class method.

## Example

```apex
PlaceQuote.GraphRequest graph = new PlaceQuote.GraphRequest('test',listOfRecords);
    PlaceQuote.PricingPreferenceEnum pricingPreference = PlaceQuote.PricingPreferenceEnum.System;
    PlaceQuote.ConfigurationInputEnum configurationPreference = PlaceQuote.ConfigurationInputEnum.RunAndAllowErrors;
    PlaceQuote.ConfigurationOptionsInput cInput = new PlaceQuote.ConfigurationOptionsInput();
    cInput.addDefaultConfiguration = true;
    cInput.executeConfigurationRules = true;
    cInput.validateAmendRenewCancel = true;
    cInput.validateProductCatalog = true;
        //Place Quote Call
     PlaceQuote.PlaceQuoteResponse resp = PlaceQuote.PlaceQuoteRLMApexProcessor.execute(pricingPreference,graph,configurationPreference,cInput);
```

-   **[ConfigurationOptionsInput Properties](#configurationoptionsinput-properties)**  


    Set the `ConfigurationOptionsInput` class properties to add default configuration, execute configuration rules, and validate the product catalog.

-   **[ConfigurationOptionsInput Methods](#configurationoptionsinput-methods)**  


    Learn more about the methods available with the `ConfigurationOptionsInput` class.


## ConfigurationOptionsInput Properties

Set the `ConfigurationOptionsInput` class properties to add default configuration, execute configuration rules, and validate the product catalog.

The `ConfigurationOptionsInput` class includes these properties.

-   **[addDefaultConfiguration](#adddefaultconfiguration)**  


    Sets the default product configuration, such as bundle and product attributes, for a quote request.

-   **[executeConfigurationRules](#executeconfigurationrules)**  


    Sets the requirement for a quote to adhere to the configuration rules.

-   **[validateAmendRenewCancel](#validateamendrenewcancel)**  


    Sets the requirement to run validations related to amend, renew, or cancel processes.

-   **[validateProductCatalog](#validateproductcatalog)**  


    Sets the requirement to validate a quote against the product catalog.


### `addDefaultConfiguration`

Sets the default product configuration, such as bundle and product attributes, for a quote request.

#### Signature

`public Boolean addDefaultConfiguration {get; set;}`



#### Property Value

Type: Boolean

Indicates whether to automatically add default configuration to the order (`true`) or not (`false`).

### `executeConfigurationRules`

Sets the requirement for a quote to adhere to the configuration rules.

#### Signature

`public Boolean executeConfigurationRules {get; set;}`



#### Property Value

Type: Boolean

Indicates whether the order must adhere to configuration rules during processing (`true`) or bypass them (`false`).

### `validateAmendRenewCancel`

Sets the requirement to run validations related to amend, renew, or cancel processes.

#### Signature

`public Boolean validateAmendRenewCancel {get; set;}`



#### Property Value

Type: Boolean

Indicates whether to run validations related to amend, renew, or cancel processes (`true`) or not (`false`).

### `validateProductCatalog`

Sets the requirement to validate a quote against the product catalog.

#### Signature

`public Boolean validateProductCatalog {get; set;}`



#### Property Value

Type: Boolean

Indicates whether the quote must be validated against the product catalog (`true`) or not (`false`).

## ConfigurationOptionsInput Methods

Learn more about the methods available with the `ConfigurationOptionsInput` class.

The `ConfigurationOptionsInput` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Determines the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Determines the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Determines the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

**_obj_**

Type: Object

Reference object that’s used to compare with the class object.

#### Return Value

Type: Boolean

Indicates if the class object is same as the reference object (`true`) or not (`false`).

### `hashCode()`

Determines the uniqueness of the external object records in a list.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: Integer

Integer hash code that represents the value of the object. Equal objects as per the `equals()` method must return the same hash code.

### `toString()`

Converts a value to a string.

#### Signature

`public String toString()`



#### Return Value

Type: String

