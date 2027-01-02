---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c47a316d3f5d541def279abfd5209475e54e89acdbdf097ba0897b58db1ddae
title: FormulaEval Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-formulaeval/apex-namespace-formulaeval.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-formulaeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 729cf084ea47aab05a791f1ea7aa6e6749f252d65e9d7252b3077869fcad56ff
products:
  - Salesforce Platform
---

# FormulaEval Namespace

The FormulaEval namespace provides classes and methods to evaluate dynamic formulas for SObjects and Apex objects. Use the methods to avoid unnecessary DML statements to recalculate formula field values or evaluate dynamic formula expressions.

When using a formula against an SObject or Apex object as the context object, the class methods or properties referenced by the formula must be global.


```apex
Account myAcc = new Account(Name='123');
       FormulaEval.FormulaInstance ff = Formula.builder()
           .withType(Schema.Account.class)
           .withReturnType(FormulaEval.FormulaReturnType.STRING)
           .withFormula('name & " (" & website & ")"')
           .build();
 
//Use the list of field names returned by the getReferenced method to generate dynamic soql
       String fieldNameList = String.join(ff.getReferencedFields(),',');
       String queryStr = 'SELECT ' + fieldNameList + ' FROM Account LIMIT 1'; //select name, website from Account
       Account s = Database.query(queryStr, AccessLevel.USER_MODE);
       System.debug(ff.evaluate(s));

```

For usage notes, see [Formula Evaluation in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-formulaeval.html).

The following are the classes and enums in the `FormulaEval` namespace.

-   **[FormulaBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/formulabuilder/apex-class-formulaeval-formulabuilder.md#formulabuilder-class)**  


    Contains methods to build and validate user-defined formulas.

-   **[FormulaGlobal Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/formulaglobal/apex-enum-formulaeval-formulaglobal.md)**  


    Specifies a global variable that references data in your organization in the `withGlobalVariables(formulaGlobals)` method.

-   **[FormulaInstance Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/formulainstance/apex-class-formulaeval-formulainstance.md#formulainstance-class)**  


    Contains a method to evaluate the formula instance.

-   **[FormulaReturnType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/formulareturntype/apex-enum-formulaeval-formulareturntype.md)**  


    Specifies the return type for the `withReturnType(returnType)` method.


