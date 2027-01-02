---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc642f4a87bb1cdacfe2739da9bd636170f9ae339269ce38c7f4fa6c72302c5
title: ConfigurationOptionsInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/configurationoptionsinput/apex-class-commerceorders-configurationoptionsinput.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-commerceorders-configurationoptionsinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bfbc5b79c1b4534606aad347fcecb81c164e8bcfa94366f6b3d087f10ac3ad8
products:
  - Revenue Cloud
---

# ConfigurationOptionsInput Class

Contains methods and properties to set the configuration options for the input to the product configurator.

## Namespace

[CommerceOrders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

## Usage

This class holds the required details of the product configuration input. Set the class properties to enable default configuration, execution of configuration rules, and validation of the product catalog. Use these class properties as an input to the [PlaceOrderExecutor Class](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderexecutor/apex-class-commerceorders-placeorderexecutor.md#placeorderexecutor-class) method.

## Example

```apex
CommerceOrders.ConfigurationOptionsInput configurationInput = new CommerceOrders.ConfigurationOptionsInput();
configurationInput.validateProductCatalog = true;
configurationInput.validateAmendRenewCancel = true;
configurationInput.executeConfigurationRules = true;
configurationInput.addDefaultConfiguration = true;

CommerceOrders.GraphRequest graph = new CommerceOrders.GraphRequest('testGraph', recordNodes);
CommerceOrders.PlaceOrderResult result = CommerceOrders.PlaceOrderExecutor.execute(graph, pricingPreference, configurationPreference, configurationInput);
```

-   **[ConfigurationOptionsInput Properties](#configurationoptionsinput-properties)**  

    Set the `ConfigurationOptionsInput` class properties to add default configuration, execute configuration rules, and validate the product catalog.

-   **[ConfigurationOptionsInput Methods](#configurationoptionsinput-methods)**  

    Learn more about the methods available with the `ConfigurationOptionsInput` class.

## ConfigurationOptionsInput Properties

Set the `ConfigurationOptionsInput` class properties to add default configuration, execute configuration rules, and validate the product catalog.

The `ConfigurationOptionsInput` class includes these properties.

-   **[addDefaultConfiguration](#adddefaultconfiguration)**  

    Sets the default product configuration, such as bundle and product attributes, for an order request.

-   **[executeConfigurationRules](#executeconfigurationrules)**  

    Sets the requirement for an order to adhere to the configuration rules.

-   **[validateAmendRenewCancel](#validateamendrenewcancel)**  

    Sets the requirement to run validations related to amend, renew, or cancel processes.

-   **[validateProductCatalog](#validateproductcatalog)**  

    Sets the requirement to validate an order against the product catalog.

### `addDefaultConfiguration`

Sets the default product configuration, such as bundle and product attributes, for an order request.

#### Signature

`public Boolean addDefaultConfiguration {get; set;}`


#### Property Value

Type: Boolean

Indicates whether to automatically add default configuration to the order (`true`) or not (`false`).

### `executeConfigurationRules`

Sets the requirement for an order to adhere to the configuration rules.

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

Sets the requirement to validate an order against the product catalog.

#### Signature

`public Boolean validateProductCatalog {get; set;}`


#### Property Value

Type: Boolean

Indicates whether the order must be validated against the product catalog (`true`) or not (`false`).

## ConfigurationOptionsInput Methods

Learn more about the methods available with the `ConfigurationOptionsInput` class.

The `ConfigurationOptionsInput` class includes these methods.

-   **[equals(obj)](#equalsobj)**  

    Determines the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  

    Determines the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  

    Converts a value to a string.

### `equals(obj)`

Determines the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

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

Integer hash code that represents the value of the object. Equal objects as per the `equals()` method must return the same hash code.

### `toString()`

Converts a value to a string.

#### Signature

`public String toString()`


#### Return Value

Type: String
