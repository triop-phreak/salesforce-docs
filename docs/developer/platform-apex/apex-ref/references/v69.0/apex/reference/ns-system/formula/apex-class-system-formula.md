---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e717ef9515e80e4bff2fdf83f9d0393ad8a0d192407506a52a84e987f3c111f2
title: Formula Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/formula/apex-class-system-formula.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-formula.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50ced4feed998b1cf58223d8fd2be333fdde1e549b33ad464f1c351d63c8bfbe
products:
  - Salesforce Platform
---

# Formula Class

Contains methods to get a builder for creating a formula instance and to update all formula fields on the input SObjects.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the Formula class in conjunction with the [FormulaBuilder](https://developer.salesforce.com/docs/platform/apex-ref/ns-formulaeval/formulabuilder/apex-class-formulaeval-formulabuilder.md#formulabuilder-class) and [FormulaInstance](https://developer.salesforce.com/docs/platform/apex-ref/ns-formulaeval/formulainstance/apex-class-formulaeval-formulainstance.md#formulainstance-class) classes in the [FormulaEval](https://developer.salesforce.com/docs/platform/apex-ref/ns-formulaeval/apex-namespace-formulaeval.md) namespace.

See [Formula Evaluation in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-formulaeval.html).

## Example

This example creates a formula instance using `Formula.builder()` and the [FormulaBuilder](https://developer.salesforce.com/docs/platform/apex-ref/ns-formulaeval/formulabuilder/apex-class-formulaeval-formulabuilder.md#formulabuilder-class) methods.


```apex
FormulaEval.FormulaInstance ff = Formula.builder()
    .withType(Account.SObjectType)
    .withReturnType(FormulaEval.FormulaReturnType.STRING)
    .withFormula('{!name} ({!website})')
    .parseAsTemplate(true)
    .build();

```

-   **[Formula Methods](#formula-methods)**  


## Formula Methods

The following are methods for `Formula`.

-   **[builder()](#builder)**  


    Creates an instance of `FormulaBuilder` for configuring the formula with formula expression, context type, and output data type as inputs.

-   **[recalculateFormulas(sobjects)](#recalculateformulassobjects)**  


    Updates (recalculates) all formula fields on the input SObjects.


### `builder()`

Creates an instance of `FormulaBuilder` for configuring the formula with formula expression, context type, and output data type as inputs.

#### Signature

`public static formulaeval.FormulaBuilder builder()`



#### Return Value

Type: [FormulaEval.FormulaBuilder](https://developer.salesforce.com/docs/platform/apex-ref/ns-formulaeval/formulabuilder/apex-class-formulaeval-formulabuilder.md#formulabuilder-class)

### recalculateFormulas(sobjects)

Updates (recalculates) all formula fields on the input SObjects.

#### Signature

`public static List<System.FormulaRecalcResult> recalculateFormulas(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**: Type: List\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> List of sObjects whose formula fields are to be recalculated.

#### Return Value

Type: List\<[FormulaRecalcResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/formularecalcresult/apex-class-system-formularecalcresult.md#formularecalcresult-class)>

#### Usage

Recalculate formula fields on new or queried SObjects. If all data is present on the SObjects, SOQL limits are not affected. If the data required to evaluate a formula field is missing, that data is retrieved and limits are changed accordingly.

The new formula values are stored in the SObjects themselves and overwrite previous values of formula fields.

#### Example


```apex
Account a = new Account();
a.Name = 'Salesforce';
a.BillingCity = 'San Francisco';
List<Account> accounts = new List<Account>{a};

List<FormulaRecalcResult> results = Formula.recalculateFormulas(accounts);
Assert.isTrue(results[0].isSuccess());
// Option 1
System.debug('New value: ' + accounts[0].get('My_Formula_Field__c'));
// Option 2
System.debug('New value: ' + results[0].getSObject().get('My_Formula_Field__c'));

```

