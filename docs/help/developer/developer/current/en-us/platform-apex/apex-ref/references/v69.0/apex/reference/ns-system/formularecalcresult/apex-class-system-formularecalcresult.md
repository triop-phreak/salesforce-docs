---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a9411cd24065802bb84b13515da32359d62032505353d1cc450f15969c28bb9
title: FormulaRecalcResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/formularecalcresult/apex-class-system-formularecalcresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-formularecalcresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b016f64ba1ad18543881e46f6d0a6f880f0c8df61a025baadadd79558e6a16de
products:
  - Salesforce Platform
---

# FormulaRecalcResult Class

The return type of the `Formula.recalculateFormulas` method.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Indicates the result and status of recalculating formulas on a single sObject. Holds a reference to the sObject and a list of all the fields that were recalculated.

## Example

This example assumes that you have a formula field called `divide__c with formula “1 / LEN(Name)`.


```apex
List<Account> accounts = [SELECT Name FROM Account WHERE Name='Acme' WITH USER_MODE];
accounts[0].Name = '';
List<FormulaRecalcResult> results = Formula.recalculateFormulas(accounts);
FormulaRecalcResult result0 = results[0];
FormulaRecalcFieldError fieldError = result0.getErrors()[0];
System.debug(fieldError.getFieldName()); // 'divide'
System.debug(fieldError.getFieldError()); // 'Division by zero'
```

-   **[FormulaRecalcResult Methods](#formularecalcresult-methods)**  


## FormulaRecalcResult Methods

The following are methods for `FormulaRecalcResult`.

-   **[getErrors()](#geterrors)**  


    If an error occurs during formula recalculation, an array of one or more database error objects, along with error codes and descriptions, is returned.

-   **[getSObject()](#getsobject)**  


    Returns the sObject with formulas recalculated.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean value that is set to `true` if the formula recalculation process completed successfully; otherwise, it is set to `false`.


### getErrors()

If an error occurs during formula recalculation, an array of one or more database error objects, along with error codes and descriptions, is returned.

#### Signature

`public List<System.FormulaRecalcFieldError> getErrors()`



#### Return Value

Type: List\<[FormulaRecalcFieldError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/formularecalcfielderror/apex-class-system-formularecalcfielderror.md#formularecalcfielderror-class)>

### getSObject()

Returns the sObject with formulas recalculated.

#### Signature

`public SObject getSObject()`



#### Return Value

Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

### isSuccess()

Returns a Boolean value that is set to `true` if the formula recalculation process completed successfully; otherwise, it is set to `false`.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

