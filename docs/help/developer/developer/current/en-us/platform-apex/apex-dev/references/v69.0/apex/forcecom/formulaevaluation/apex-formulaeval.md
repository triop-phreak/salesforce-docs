---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61f23f0ae0b3b9458d842dfa42a9ae6dc90c5c7ac5cfd357bb53863a055d047f
title: Formula Evaluation in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/formulaevaluation/apex-formulaeval.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-formulaeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eca7e2d191f24f8a4dfbbcdea6ef7327ae51cdd4770b97644ed7294ebb03670
products:
  - Salesforce Platform
---

# Formula Evaluation in Apex

Formula evaluation in Apex helps avoid unnecessary DML statements to recalculate formula field values and evaluate dynamic formula expressions. Dynamic formulas in Apex support SObjects and Apex objects as context objects. The context type that corresponds to the Apex class used in the `FormulaBuilder.withType()` method must be a global, user-defined Apex class. Any fields, properties, or methods that the formula references must also be global.

**note:** If formula fields on the input SObjects require a round-trip request to the database, use the [`Formula.recalculateFormulas()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Formula.htm#apex_System_Formula_recalculateFormulas) method.

Formulas in Apex support these features.

- Reference Apex types in formula fields. The values contained in individual components of such Apex types are accessed and evaluated by the formula. [Address](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_system_Address.htm#topic-title), [Location](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_system_Location.htm#topic-title), [URL](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_url.htm#topic-title), and [UUID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_UUID.htm#apex_class_System_UUID) System types are supported.
- Reference standard lookups and custom lookups in formula fields.
- Access polymorphic relationship fields.
- Access the return value from the `toString()` method in formula fields.

Formula evaluation in Apex is bound by the [formula field character limit](https://help.salesforce.com/s/articleView?id=platform.formula_field_limits.htm&type=5), but not the compile size limit. A formula can contain up to 3,900 characters including spaces, return characters, and comments.

Formula functions that are available to use in Apex are ones that can be used in validation rules. For details, see [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5).

**See Also**

- [_Apex Reference Guide:_ FormulaEval Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_formulaeval.htm)
