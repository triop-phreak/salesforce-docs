---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5d334ede2437119f6f2db7a7755d5ed35bab301aaed6f189b471f062bae43cc
title: ConfigurationOptionsInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/configurationoptionsinput/apex-class-revsalestrxn-configurationoptionsinput.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsalestrxn-configurationoptionsinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4324e4a470c445ca0a4c5000660e85c9afd223aa500a4a4e8ca9ceb7e496557d
products:
  - Revenue Cloud
---

# ConfigurationOptionsInput Class

Contains methods and properties to set the configuration options for the input to the product configurator.

## Namespace

[RevSalesTrxn](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsalestrxn.md)

## Usage

This class holds the required details of the product configuration input. Set the class properties to enable default configuration, execution of configuration rules, and validation of the product catalog. Use these class properties as an input to the [PlaceSalesTransactionExecutor](https://developer.salesforce.com/docs/revenue/revenue-management/placesalestransactionexecutor/apex-class-revsalestrxn-placesalestransactionexecutor.md#placesalestransactionexecutor-class) class method.

## Example

```apex
        RevSalesTrxn.GraphRequest graph = new RevSalesTrxn.GraphRequest('test', listOfRecords);
    RevSalesTrxn.PricingPreferenceEnum pricingPrefEnum = RevSalesTrxn.PricingPreferenceEnum.SYSTEM;
    RevSalesTrxn.ConfigurationExecutionEnum configurationExecutionEnum = RevSalesTrxn.ConfigurationExecutionEnum.SYSTEM;
    RevSalesTrxn.ConfigurationOptionsInput cInput = new RevSalesTrxn.ConfigurationOptionsInput();
    cInput.addDefaultConfiguration = true;
    cInput.executeConfigurationRules = true;
    cInput.validateAmendRenewCancel = true;
    cInput.validateProductCatalog = true;
        //Place Sales Transaction API Call
     RevSalesTrxn.PlaceSalesTransactionResponse resp = PlaceQuote.PlaceSalesTransactionExecutor.execute(graph,pricingPrefEnum,configurationExecutionEnum,cInput,null);
```

-   **[ConfigurationOptionsInput Properties](#configurationoptionsinput-properties)**  

    Set the ConfigurationOptionsInput class properties to add default configuration, execute configuration rules, and validate the product catalog.

-   **[ConfigurationOptionsInput Methods](#configurationoptionsinput-methods)**  

    Learn more about the methods available with the ConfigurationOptionsInput class.

## ConfigurationOptionsInput Properties

Set the ConfigurationOptionsInput class properties to add default configuration, execute configuration rules, and validate the product catalog.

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

Learn more about the methods available with the ConfigurationOptionsInput class.

The `ConfigurationOptionsInput` class includes these methods.

-   **[equals(obj)](#equalsobj)**  

    Determines the equality of external objects in a list. This method is dynamic and is based on the equals() method in Java.

-   **[hashCode()](#hashcode)**  

    Determines the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  

    Converts a value to a string.

### `equals(obj)`

Determines the equality of external objects in a list. This method is dynamic and is based on the equals() method in Java.

#### Signature

`public Boolean equals(Object obj)`


#### Parameters

**_obj_**

Type: Object

Reference object that’s used to compare with the class object.

#### Return Value

Type: Boolean

Indicates if the class object is same as the reference object (`true`) or not (`false`).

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
