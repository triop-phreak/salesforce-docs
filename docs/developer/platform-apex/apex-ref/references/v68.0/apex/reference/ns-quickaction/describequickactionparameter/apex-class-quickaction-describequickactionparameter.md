---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 773f50aac8453a255abdf18e54a1010b02e9740255932e415d04eabeddbaa50d
title: DescribeQuickActionParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-quickaction/describequickactionparameter/apex-class-quickaction-describequickactionparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describequickactionparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 959dbb4f007f34ce003b4cc93e4b606a574d60273788082fbaa007b3b1dcf0ab
products:
  - Salesforce Platform
---

# DescribeQuickActionParameter Class

Represents the parameters corresponding to a quick action.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

-   **[DescribeQuickActionParameter Properties](#describequickactionparameter-properties)**  


    Learn more about the available properties with the `CalculateTaxRequest` class.

-   **[DescribeQuickActionParameter Methods](#describequickactionparameter-methods)**  


## DescribeQuickActionParameter Properties

Learn more about the available properties with the `CalculateTaxRequest` class.

The following are properties for `DescribeQuickActionParameter`.The following are properties for `DescribeQuickActionParameter`.

-   **[parametername](#parametername)**  


    Describes the name of the parameter that can be associated with a specific quick action type. For example, User Utterance is a parameter that is associated with agent quick actions.

-   **[parametertype](#parametertype)**  


    Describes the type of quick action. The type can either be Input or Output.

-   **[parametervalue](#parametervalue)**  


    Describes the value of the parameter associated with the quick action.


### `parametername`

Describes the name of the parameter that can be associated with a specific quick action type. For example, User Utterance is a parameter that is associated with agent quick actions.

#### Signature

`public String parametername {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `parametertype`

Describes the type of quick action. The type can either be Input or Output.

#### Signature

`public String parametertype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `parametervalue`

Describes the value of the parameter associated with the quick action.

#### Signature

`public String parametervalue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## DescribeQuickActionParameter Methods

The following are methods for `DescribeQuickActionParameter`.

-   **[getParameterName()](#getparametername)**  


    Returns the name of the parameter associated with the quick action.

-   **[getParameterType()](#getparametertype)**  


    Returns the type of the parameter associated with the quick action. This can either be Input or Output.

-   **[getParameterValue()](#getparametervalue)**  


    Returns the value of the parameter associated with the quick action.


### `getParameterName()`

Returns the name of the parameter associated with the quick action.

#### Signature

`public String getParameterName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getParameterType()`

Returns the type of the parameter associated with the quick action. This can either be Input or Output.

#### Signature

`public String getParameterType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getParameterValue()`

Returns the value of the parameter associated with the quick action.

#### Signature

`public String getParameterValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

