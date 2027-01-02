---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6757d488e6ce543055ebb84a2b9fd911f96c70193eb0fb279f2607d6a4cc90f
title: Result Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-dataweave/result/apex-class-dataweave-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-dataweave-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 354d5395c288ad9be2566f6a6e51db8f53523ab16a8f5c160f06b6cd24f9f153
products:
  - Salesforce Platform
---

# Result Class

Contains methods to retrieve data that was transformed using Script class methods.

## Namespace

[DataWeave](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-dataweave.md)

## Example

See [Script Class](https://developer.salesforce.com/docs/platform/apex-ref/references/script/apex-class-dataweave-script.md#script-class) for an example to run a DataWeave script from Apex and retrieve the resulting script output.

-   **[Result Methods](#result-methods)**  


## Result Methods

The following are methods for `Result`.

-   **[getValue()](#getvalue)**  


    Returns the result of a DataWeave script execution as an object.

-   **[getValueAsString()](#getvalueasstring)**  


    Returns the result of a DataWeave script execution as a string value.


### `getValue()`

Returns the result of a DataWeave script execution as an object.

#### Signature

`public Object getValue()`



#### Return Value

Type: Object

### `getValueAsString()`

Returns the result of a DataWeave script execution as a string value.

#### Signature

`public String getValueAsString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

