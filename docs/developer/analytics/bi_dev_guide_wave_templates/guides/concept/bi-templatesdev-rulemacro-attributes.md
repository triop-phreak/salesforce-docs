---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50d2fe6b741ac07df8dd41f83387d8f4185a28ee54320c367fd862e3f5539a27
title: Rule Macro And Macro Definition Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-rulemacro-attributes.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-rulemacro-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbe6a3bdd94deeb5c75fcf1c3426e184e642024ae158c114ec972029b7c12426
products:
  - CRM Analytics
---

# Rule Macro And Macro Definition Attributes

A rule macro object contains a collection of macro definition objects. Macro definition objects define the logic of macros and their return values.

Macro object attributes are as follows:

- namespace: A unique string identifier (to the template) used to scope the collection of macro definitions.
- definitions: Array of macro definition objects defined within the rule macro..

Macro definition object attributes are as follows:

- name: The name of the macro.
- description: A string that describes what the macro does.
- parameters: An array of zero or more parameter names that the macro expects.
- actions: An array of zero or more rule actions to perform as part of the macro.
- returns: An expression or literal value to be returned from the macro.

## Macro Definition Parameters

The number of parameters passed in the macro function call must match the number of parameters defined in the macro. They’re passed in the order defined in the macro definition. You can use a maximum of 10 parameters per macro.

Parameters can be referenced in the body of the macro using standard expression syntax: `${p.<parameter_name>}`. Parameters can be referenced in any action that accepts expressions. Macros in actions support `“path”` statements so that expressions can be used for more dynamic JSON path handling. See Macro Examples.

Parameters are scoped to the execution of the macro call and any references to `${p.<parameter_name>)` fails outside the scope of the macro.
