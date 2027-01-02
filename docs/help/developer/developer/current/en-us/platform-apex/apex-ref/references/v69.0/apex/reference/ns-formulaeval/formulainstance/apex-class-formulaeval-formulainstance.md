---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c92d6035f95c8fcb93f9b9453b919be3245bccb01b5fd33dcaa1dcfabae493f5
title: FormulaInstance Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-formulaeval/formulainstance/apex-class-formulaeval-formulainstance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-formulaeval-formulainstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aad962bc2b9f3f57cbf7f834252461026be35f387d199adf2eb56501400aa29f
products:
  - Salesforce Platform
---

# FormulaInstance Class

Contains a method to evaluate the formula instance.

## Namespace

[FormulaEval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-formulaeval.md)

## Example


```apex
global with sharing class MotorYacht {
   global Integer lengthInYards;
   global Integer numOfGuestCabins;
   global String name;
   global Account owner;
}
```


```apex

MotorYacht aBoat = new MotorYacht();
aBoat.lengthInYards = 52; 
aBoat.numOfGuestCabins = 4;
aBoat.name = 'RV Foo';
FormulaEval.FormulaInstance isItSuper = Formula.builder()
                            .withReturnType(FormulaEval.FormulaReturnType.STRING)
                            .withType(MotorYacht.class)
                            .withFormula('IF(lengthInYards < 100, "Not Super", "Super")')
                            .build();
isItSuper.evaluate(aBoat); //=> "Not Super"

aBoat.owner = new Account(Name='Acme Watercraft', Site='New York');
FormulaEval.FormulaInstance ownerDetails = Formula.builder()
                            .withReturnType(FormulaEval.FormulaReturnType.STRING)
                            .withType(MotorYacht.class)
                            .withFormula('owner.Name & " (" & owner.Site & ")"')
                            .build();
ownerDetails.evaluate(aBoat); //=> "Acme Watercraft (New York)"

```

## Usage

The context type in the `withType` method must be a global, user-defined Apex class. Any fields or properties that the formula references must also be global.

-   **[FormulaInstance Methods](#formulainstance-methods)**  


## FormulaInstance Methods

The following are methods for `FormulaInstance`.

-   **[evaluate(contextObject)](#evaluatecontextobject)**  


    Calculates the formula expression and returns the formula output.

-   **[getReferencedFields()](#getreferencedfields)**  


    Returns a set of strings that denote the field names referenced in a formula.


### `evaluate(contextObject)`

Calculates the formula expression and returns the formula output.

#### Signature

`public Object evaluate(Object contextObject)`



#### Parameters

-   **_contextObject_**: Type: Object An instance of the Apex class as generated with the `FormulaBuilder.builder()` method.

#### Return Value

Type:

Object Apex type that corresponds to the Apex class as configured by the `withType()` method in the `FormulaBuilder` class.

### `getReferencedFields()`

Returns a set of strings that denote the field names referenced in a formula.

#### Signature

`public Set<String> getReferencedFields()`



#### Return Value

Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md#set-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

#### Usage

A formula is built and evaluated in the context of the current namespace of the subscriber org. If you package a formula that references fields, the fields must be fully qualified with the namespace name.

#### Example


```apex
FormulaEval.FormulaInstance ff = Formula.builder()
                                 .withType(Schema.Account.class)
                                 .withReturnType(FormulaEval.FormulaReturnType.STRING)
                                 .withFormula('name & website')
                                 .build();

// Returns the field names 'name', and 'website' required to process the formula
Set<String> fieldNames = ff.getReferencedFields(); 

// Use the list of field names to generate dynamic soql
String queryStr = 'select ' + string.join(fieldNames, ', ') + ' from Account limit 1'; 
List<sObject> accounts = Database.query(queryStr, AccessLevel.USER_MODE);
string formulaOutput = (string)ff.evaluate(accounts[0]);
System.debug(formulaOutput);
```

