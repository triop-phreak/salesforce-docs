---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da9b65f9fcdc51abdc72467c03854bb6e5796208215fe451e75873a7d5515719
title: Metadata Wizard Expression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/metadata-expression.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/metadata-expression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc9879329288c382c82bc90cba025bbb8c7ac9505b28b16f2086bf6f6ee4c0a8
products:
  - Consumer Goods
---

# Metadata Wizard Expression

Expressions provide dynamic values to Wizard Components. Wizard Components accept expressions in some of their metadata properties. With expressions, you can also access instance values of other Wizard Components and dynamically set the metadata attributes, and create conditions. When a Wizard Component has an expression as a metadata attribute, the Wizard Component gets re-rendered every time the expression value changes.

## Literal Value

An expression that doesn’t match the structure of the other expression types.

**Example**


```nolang
"{! !(promoTemplate.Name == 'Test' || promoTemplate.Name != 'Test2') }"
...
```

Access the properties of identifiers using the dot notation:


```nolang
"{! promoTemplate.Name }"
```

||||
|-|-|-|
|**Literal**|**Example**|**Resolves to**|
|`true`|`"{! true }"`|Boolean true|
|`false`|`"{! false }"`|Boolean false|
|`null`|`"{! null }"`|null|

## String Expressions

A string with a specific start and end sequence of characters ("{!" and "}").

Use these expressions to retrieve values from other Wizard Component instances by specifying the component ID of the Wizard Component instance.

**Example**


```nolang
...
{
    "id": "myCheckboxField",
    "type": "Checkbox",
},
...
{
    "id": "myOtherField",
    "active": "{! myCheckboxField }",
...
```

## Logical Expressions

An object with these three properties - `left`, `right`, and `operator`.

Use this expression to perform operations between different values.

**Example**


```nolang
{
    "left": <expression>
    "operator": "equal",
    "right" : <expression>
}
  
// Example
...
"active" : {
    "left": "{! myCheckbox}",
    "operator":"equal",
    "right": true
},
...
```

List of available operators:

-   `and`
-   `or`
-   `equal`
-   `notEqual`
-   `greaterThan`
-   `lessThan`
-   `greaterThanOrEqual`
-   `lessThanOrEqual`
-   `sum`
-   `subtract`
-   `multiply`
-   `divide`

## Expression Variables

Additional values can also be referenced from expressions:

-   \_input\_ → The input payload passed to the Wizard instance during its creation. Use this variable to set default values:

    -   `"{! _input_.Slogan }"`

## Identifiers for Custom, SObject, and SObject Field Labels

To get custom, sObject, and sObject field labels, use the identifiers, `$Label` and `$SObjectType` in expressions.

**note:** All Wizard Components support expressions with the `$Label` and `$SObjectType` identifiers.

**Expression Syntax for a Custom Label:** `{! $Label.<Label name with namespace> }`

**Expression Syntax for an sObject Label:** `{! $SObjectType.<SObject names with namespace>.label }`

**Expression Syntax for a Field Label:** `$SObjectType.<SObject names with namespace>.fields.<SObject Field with namespace>.label }`

**Examples:** `{! $Label.cgcloud__NPW_KPI }` `{! 'Test ' + $Label.cgcloud__NPW_KPI + ' Test' }` `{! $SObjectType.cgcloud__Promotion__c.label }` `{! $SObjectType.cgcloud__Promotion__c.pluralLabel }` `{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Slogan__c.label }` `{! $SObjectType.cgcloud__Promotion__c.label + ' - ' + $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Slogan__c.label }`

