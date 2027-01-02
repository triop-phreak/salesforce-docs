---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b128b429bcb5148cb34834cf3c498dd6ed2fd3a9d2867051d05aa42c75c9123e
title: FormulaBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-formulaeval/formulabuilder/apex-class-formulaeval-formulabuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-formulaeval-formulabuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 798d78a2a5a3a30f2f5cf296fc88c3c0ce94aa4e80efe362854d25a692371ae7
products:
  - Salesforce Platform
---

# FormulaBuilder Class

Contains methods to build and validate user-defined formulas.

## Namespace

[FormulaEval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-formulaeval.md)

## Usage

The context type that corresponds to the Apex class used in the builder `withType()` method must be a global, user-defined Apex class. Any fields or properties that the formula references must also be global.

-   **[FormulaBuilder Methods](#formulabuilder-methods)**  


## FormulaBuilder Methods

The following are methods for `FormulaBuilder`.

-   **[build()](#build)**  


    Validates and returns the formula instance created using the `FormulaBuilder` methods.

-   **[parseAsTemplate(templateMode)](#parseastemplatetemplatemode)**  


    Optional. Indicates whether a formula expression created with the `build()` method is evaluated in template mode. In template mode, values are interpolated into a string by using merge field syntax rather than by concatenating strings with the `&` operator. Merge fields use the syntax `{!Object_Name.Field_Name}`, where names are preceded by an exclamation mark and enclosed in curly braces.

-   **[treatNumericNullAsZero(isNumericNullZero)](#treatnumericnullaszeroisnumericnullzero)**  


    Optional. Indicates whether a null for a numeric data type is treated as zero while evaluating the formula with the `build()` method.

-   **[withFormula(formulaText)](#withformulaformulatext)**  


    Required. Sets the formula expression that the `build()` method uses to create the formula instance.

-   **[withGlobalVariables(formulaGlobals)](#withglobalvariablesformulaglobals)**  


    Optional. Sets the list of global variables that can be referenced in the formula expression created with the `build()` method.

-   **[withReturnType(returnType)](#withreturntypereturntype)**  


    Required. Sets the formula output data type for the formula instance created with the `build()` method.

-   **[withType(contextType)](#withtypecontexttype)**  


    Sets the Apex type that corresponds to the Apex class used with the `build()` method.

-   **[withType(contextType)](#withtypecontexttype)**  


    Sets the Apex type that corresponds to the Apex class used with the `build()` method to SObject type.


### `build()`

Validates and returns the formula instance created using the `FormulaBuilder` methods.

#### Signature

`public FormulaEval.FormulaInstance build()`



#### Return Value

Type: [FormulaEval.FormulaInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/formulainstance/apex-class-formulaeval-formulainstance.md#formulainstance-class)

Returns an instance of the `FormulaInstance` object. If the formula validation such as field references, functions, or syntax, fails, the method throws a `FormulaValidationException` exception.

### `parseAsTemplate(templateMode)`

Optional. Indicates whether a formula expression created with the `build()` method is evaluated in template mode. In template mode, values are interpolated into a string by using merge field syntax rather than by concatenating strings with the `&` operator. Merge fields use the syntax `{!Object_Name.Field_Name}`, where names are preceded by an exclamation mark and enclosed in curly braces.

#### Signature

`public formulaeval.FormulaBuilder parseAsTemplate(Boolean templateMode)`



#### Parameters

-   **_templateMode_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) If `true`, the formula expression is evaluated in template mode. The default value is `false`.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

#### Usage

In template mode, the `FormulaEval.FormulaReturnType` value that’s set with `withReturnType()` must be `STRING`.

Template mode supports the same global variables, formula expressions, and context types as non-template mode, as long as they are correctly set using the FormulaBuilder methods.

#### Example

In this example, `true` is passed to `parseAsTemplate()`. The formula expression is evaluated in template mode, so the values of the `name` and `website` fields on the Account record are interpolated into the string using merge field syntax. The output is equal to the expression `'name & " (" & website & ")"'`.


```apex
FormulaEval.FormulaInstance ff = Formula.builder()
    .withType(Schema.Account.class)
    .withReturnType(FormulaEval.FormulaReturnType.STRING)
    .withFormula('{!name} ({!website})')
    .parseAsTemplate(true)
    .build();
```

### `treatNumericNullAsZero(isNumericNullZero)`

Optional. Indicates whether a null for a numeric data type is treated as zero while evaluating the formula with the `build()` method.

#### Signature

`public FormulaEval.FormulaBuilder treatNumericNullAsZero(Boolean isNumericNullZero)`



#### Parameters

-   **_isNumericNullZero_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) If `true`, null for numeric is treated as zero. The default value is `false`.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

### `withFormula(formulaText)`

Required. Sets the formula expression that the `build()` method uses to create the formula instance.

#### Signature

`public FormulaEval.FormulaBuilder withFormula(String formulaText)`



#### Parameters

-   **_formulaText_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

### `withGlobalVariables(formulaGlobals)`

Optional. Sets the list of global variables that can be referenced in the formula expression created with the `build()` method.

#### Signature

`public FormulaEval.FormulaBuilder withGlobalVariables(List<formulaeval.FormulaGlobal> formulaGlobals)`



#### Parameters

-   **_formulaGlobals_**: Type: List\<FormulaEval.[FormulaGlobal](https://developer.salesforce.com/docs/platform/apex-ref/references/formulaglobal/apex-enum-formulaeval-formulaglobal.md)\> Uses values from the `FormulaGlobal` enum.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

### `withReturnType(returnType)`

Required. Sets the formula output data type for the formula instance created with the `build()` method.

#### Signature

`public FormulaEval.FormulaBuilder withReturnType(formulaeval.FormulaReturnType returnType)`



#### Parameters

-   **_returnType_**: Type: [FormulaEval.FormulaReturnType](https://developer.salesforce.com/docs/platform/apex-ref/references/formulareturntype/apex-enum-formulaeval-formulareturntype.md) Uses values from the `FormulaReturnType` enum.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

### `withType(contextType)`

Sets the Apex type that corresponds to the Apex class used with the `build()` method.

#### Signature

`public formulaeval.FormulaBuilder withType(System.Type contextType)`



#### Parameters

-   **_contextType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/type/apex-methods-system-type.md#type-class) An instance of the Apex class type.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

### `withType(contextType)`

Sets the Apex type that corresponds to the Apex class used with the `build()` method to SObject type.

#### Signature

`public formulaeval.FormulaBuilder withType(Schema.SObjectType contextSObjectType)`



#### Parameters

-   **_contextSObjectType_**: Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class) An instance of the SObject type.

#### Return Value

Type: [FormulaEval.FormulaBuilder](#formulabuilder-class)

#### Example

This example uses an SObject type as an input in the `withType()` method to build and evaluate a formula.


```apex
FormulaEval.FormulaInstance ff = Formula.builder()
    .withReturnType(FormulaEval.FormulaReturnType.Boolean)
    .withType(Account.SObjectType)
    .withFormula('ISBLANK(Site)')
    .build();

Boolean siteIsBlank = (Boolean)ff.evaluate(new Account(Site='Test'));
Assert.isFalse(siteIsBlank);


```

