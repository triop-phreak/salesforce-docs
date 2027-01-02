---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4aeb865cf028ce94f5f11da0f8e2dad54182150e0d12d3d22f9970f5556a3ea
title: FormulaRecalcFieldError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/formularecalcfielderror/apex-class-system-formularecalcfielderror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-formularecalcfielderror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c39dd77b9051974413d2dbe740b7e6cfc6a7fb1bba3e179eb7d1272ea59fe4
products:
  - Salesforce Platform
---

# FormulaRecalcFieldError Class

The return type of the `FormulaRecalcResult.getErrors` method.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[FormulaRecalcFieldError Methods](#formularecalcfielderror-methods)**  


## FormulaRecalcFieldError Methods

The following are methods for `FormulaRecalcFieldError`.

-   **[getFieldError()](#getfielderror)**  


    Returns a message describing the errors encountered during formula recalculation.

-   **[getFieldName()](#getfieldname)**  


    Returns the name of the formula recalculation error field.


### getFieldError()

Returns a message describing the errors encountered during formula recalculation.

#### Signature

`public String getFieldError()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getFieldName()

Returns the name of the formula recalculation error field.

#### Signature

`public String getFieldName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

