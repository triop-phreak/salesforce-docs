---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1a05b234fbdcba540f1150cd08341199d0942cf03294a044f71f1af37b795568
title: FormulaRecalcFieldError Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_System_FormulaRecalcFieldError.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_FormulaRecalcFieldError.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f5fb5cfb5d93a3a717871f76622b94db0883dfb7057b3b8c23ce7491328cee6
description: The return type of the FormulaRecalcResult.getErrors method.Returns a message describing the errors encountered during formula recalculation. Returns the name of the formula recalculation error field.
---
# FormulaRecalcFieldError Class

The return type of the FormulaRecalcResult.getErrors method.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

- **[FormulaRecalcFieldError Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_FormulaRecalcFieldError.htm#apex_System_FormulaRecalcFieldError_methods)**

## FormulaRecalcFieldError Methods

The following are methods for FormulaRecalcFieldError.

- **[getFieldError()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_FormulaRecalcFieldError.htm#apex_System_FormulaRecalcFieldError_getFieldError)**  
    Returns a message describing the errors encountered during formula recalculation.
- **[getFieldName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_FormulaRecalcFieldError.htm#apex_System_FormulaRecalcFieldError_getFieldName)**  
    Returns the name of the formula recalculation error field.

### getFieldError()

Returns a message describing the errors encountered during formula recalculation.

#### Signature

public String getFieldError()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getFieldName()

Returns the name of the formula recalculation error field.

#### Signature

public String getFieldName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")