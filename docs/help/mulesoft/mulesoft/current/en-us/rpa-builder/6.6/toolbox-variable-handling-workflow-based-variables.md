---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d5ce1b14ba5595394c29555fe79c1b0736b1976286b25d41b1e4205e273dae2
title: Workflow Based Variables
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-workflow-based-variables.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-workflow-based-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e35d3785e5b76b353517af808865804eb1ef8e450f83e92de961d8c28534ff14
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Workflow Based Variables

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Workflow Based Variables_ Action Step contains variables which can be used throughout the
entire Workflow and which can be modified.

The variables are typed. They may be structured as text (_alphanumeric_), whole numbers (_integers_)
or floats (_floating_\-_point numbers_), Boolean values (_Boolean_) and lists (_array_).

Use the _Set Variable_ and the _Set Array Variable_ Action Steps to overwrite the initial variable
values with new values at a later point in the Workflow.

The _Workflow Based Variables_ Action Step can only appear once in a Workflow and must be positioned
in the _Workflow Initialization_ section.

## Properties

This Action Step contains no special properties other than the _common_ ones.

## Inbound Variables

This Action Step possesses no inbound variables.

## Outbound Variables

All _Workflow Based Variables_ are outbound variables.

They are specified in the format Workflow Based Variables.\[name of variables\].

In the _Variable Mappings_ for an Action Step only those _Workflow Based Variables_ of the
appropriate type are shown.

The symbols next to the variable names indicate the type.

Action Steps which work with strings will show _Workflow Based Variables_ of all types except
_Array_.

Action Steps which work with arrays internally can also use alphanumeric variables.

That is why such Action Steps will show array and alphanumeric _Workflow Based Variables_ to choose
from.

(It is possible to populate the elements of an array via a string if this string contains comma
separated values. For more information, please refer to the section entitled
[\_Set Array Variable](#<em>Set_Array_Variable).)

## Wizard

Add a new variable. Then select the type of variable from the menu. You can then enter the name,
description, and value of the variables directly into the relevant fields.

The variable names can be comprised of a combination of letters, numbers, and underscores.

Special characters and spaces are not permitted.

The variable name must be unique. It must not be used multiple times for different variables.

The floating point variable will display up to 14 decimal digits. When entering more than 14 decimal
digits the value will be rounded off to the nearest 14th place.

The elements for array variables must be separated by commas.

The values for array variables are initially saved as strings. That is why, when saving the Action
Step, all array elements which are not yet presented in double quotes will automatically be placed
in double quotes.

If you want to include an element containing one or more commas in your list, you must place this
element in double quotes before saving it.

E.g. “4,2” or “many commas: ,,,, , , ”

Text elements are permitted to contain single quotes:

E.g. “This ‘text’ contains single quotation marks.”

Text elements which need to contain double quotes must include another double quotation mark before
each double quotation mark and the whole element also needs to be placed inside double quotes.

E.g. “This “”text”” contains double quotation marks.”

## Example

Car servicing is to be processed automatically at a workshop. For this purpose the variables
required in the Workflow are to be created as Workflow Based Variables. For testing purposes, they
may be pre-populated with meaningful values.

If all Transactions are active, the Workflow Based Variables in Transaction 120 are populated with
data from the application using the _Set Variable_ Action Step.

In the example, however, only Transactions 130 and above are intended to be tested.

Because the variables are not generated first in Transaction 120 and instead are generally available
as Workflow Based Variables, Transactions 100 – 120 can simply be deactivated and the other parts of
the Workflow work with the initial values.

## Variable or Workflow Based Variables?

The _Workflow Based Variables_ provide a clear overview and a place for all the variables used
within a Workflow.

They are already standardized and, by contrast to the variables in the _Variable_ Action Step, do
not need to be converted to an appropriate type for use in a different Action Step.

Because they are not first generated within a transaction, any parts of the Workflow can be
_disabled_ or _enabled_ without breaking the mapping between variables.

The possibility of initially populating the _Workflow Based Variables_ means that different
scenarios can be effected deliberately in the process. This makes it easier to test individual parts
of a large Workflow.

The _Variable_ Action Step is intended to be used if information is being stored that is only
required within a single Transaction and is then not subsequently needed.

## See Also

- [Session Based Variables](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-session-based-variables)
