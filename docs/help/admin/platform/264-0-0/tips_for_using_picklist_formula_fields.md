---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f66a8d05da1c5262ee81dc7349a25b36a46ccc680ab14fb3848a65834410a0b3
title: Tips for Working with Picklist and Multi-Select Picklist Values in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_picklist_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_picklist_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 950b518922e7f7eaba76a4fefa53d46c95636a20a482c3ed931b761ca44430ff
description: Get tips on building formulas that reference values from picklist and multi-select picklists. Plus, find guidance on working with boolean checkbox fields and dealing with common errors.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Working with Picklist and Multi-Select Picklist Values in Formulas

Get tips on building formulas that reference values from picklist and multi-select picklists. Plus, find guidance on working with boolean checkbox fields and dealing with common errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Because Salesforce stores picklist values differently than other field types, working with these values in formulas requires specialized functions. Using most formula functions or standard comparison operators (such as = or !=) results in errors.

## Picklists

To reference picklist values in formulas, use only these three functions.

- ISPICKVAL: Determines whether a picklist field contains a specific value.
    - Example use case: Create a validation rule formula that shows an alert if a Case Status picklist equals `Escalated`.
- CASE: Assigns a specific value to each option in your picklist.
    - Example use case: Calculate a Due Date formula field by assigning a numeric value to every option in a Priority picklist, where `High` converts to 1 day and `Low` converts to 7 days.
- TEXT: Converts the selected value of a picklist into standard text, where the text is the value’s API name. After converting a picklist value to text, you can then combine it with other fields. Available only in flow formula resources, formula fields, validation rules, and workflow field updates.
    - Example use case: Create a unique record ID formula field by combining a `Region` picklist value with a Year field.

For guidance on syntax for these functions, plus tips and examples, see [ISPICKVAL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ispickval.htm&release=264.0.0&type=5 "Determines if the value of a picklist field is equal to a text literal you specify."), [CASE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_case.htm&release=264.0.0&type=5 "Checks a given expression against a series of values. If the expression is equal to a value, returns the corresponding result. If it isn't equal to any of the values, returns the else_result."), and [TEXT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_text.htm&release=264.0.0&type=5 "Converts a percent, number, date, date/time, or currency type field into text anywhere formulas are used. Also, converts picklist values to text in approval rules, approval step rules, workflow rules, escalation rules, assignment rules, auto-response rules, validation rules, formula fields, field updates, and custom buttons and links.").

## Multi-Select Picklists

To reference multi-select picklist values in formulas, use only these functions.

- INCLUDES: Checks whether a multi-select picklist contains a specific value (even if other values are also chosen).
    - Example use case: Create a formula field that automatically sets a checkbox return type (called VIP Member) when a user selects the `Golf` option in the Interests picklist.
- ISBLANK: Checks if the user hasn’t selected any options in the picklist.
    - Example use case: Create a validation rule formula that prevents a user from saving a record when a multi-select picklist field is empty.
- ISCHANGED: Checks if the user modified the list of picklist selections during the current edit session. Available only in assignment rules, validation rules, workflow field updates, and workflow rules that use the evaluation criteria: **Evaluate the rule when a record is: created, and every time it’s edited**.
    - Example use case: Create a validation rule formula that prevents users from changing the selections in an Approved Vendors picklist if the account is active.
- PRIORVALUE: Checks what a picklist’s selections were before a user’s changes. Available only in assignment rules, validation rules, workflow field updates, and workflow rules that use the evaluation criteria: **Evaluate the rule when a record is: created, and every time it’s edited**.
    - Example use case: Create a validation rule formula that requires a user to provide a reason if they deselect the `Critical` option in the Tags picklist.

These functions also apply for multi-select picklist values in formulas, but with some considerations.

- CONTAINS: Checks if a specific text string appears anywhere within the selected values in a multi-select picklist. Works only in Process Builder or Flow formulas that use the **Conditions are met** criteria for running actions. It’s better to use INCLUDES instead.
    
    - Example use case: Create a Process Builder formula that triggers an action if any of the user’s selections in the Interests picklist contain the text `Golf`.
    
    This function matches partial words. In the example, if the user selects Mini-Golf, the formula triggers the action because that value includes the text “Golf.” Be careful with short words—searching for Ten matches both “Tennis” and “Tent.”
- ISNULL: Checks if a field is empty. This function is old and doesn’t handle empty text fields or picklists well. Use ISBLANK for new formulas.

For guidance on syntax for these functions, plus tips and examples, see [INCLUDES](https://help.salesforce.com/s/articleView?id=platform.customize_functions_includes.htm&release=264.0.0&type=5 "Determines if any value selected in a multi-select picklist field equals a text literal you specify."), [ISBLANK](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isblank.htm&release=264.0.0&type=5 "Determines if an expression has a value and returns TRUE if it does not. If it contains a value, this function returns FALSE."), [ISCHANGED](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ischanged.htm&release=264.0.0&type=5 "Compares the value of a field to the previous value and returns TRUE if the values are different. If the values are the same, this function returns FALSE."), [PRIORVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_priorvalue.htm&release=264.0.0&type=5 "Returns the previous value of a field."), [CONTAINS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_contains.htm&release=264.0.0&type=5 "Compares two arguments of text and returns TRUE if the first argument contains the second argument. If not, returns FALSE."), and [ISNULL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isnull.htm&release=264.0.0&type=5 "Determines if an expression is null (blank) and returns TRUE if it is. If it contains a value, this function returns FALSE.").

## Standard Checkbox Fields (Booleans)

Some standard objects include special checkbox fields (booleans) that summarize a record’s status. For example: IsEscalated on Cases, IsWon and IsClosed on Opportunities, IsClosed on Tasks and Events, and IsConverted on Leads.

These fields aren’t picklists. While they relate to status, they’re actually checkboxes that hold a TRUE or FALSE value. The system manages these checkboxes. You can use these fields directly on formulas without the specialized functions, such as ISPICKVAL, that picklists require. For example, to identify a closed opportunity, you can simply use:

```
IsClosed = TRUE
```

When building formulas based on status, check whether a standard checkbox field such as IsWon does what you need. It’s often simpler than writing a complex logic statement for a picklist field such as StageName.

## Troubleshooting Common Errors When Referencing Picklist Values in Formulas

- Error: Picklist fields are only supported in certain functions
    - Likely Cause: You tried to compare a picklist field directly to text (for example, `Status = "Open"` or used a math or text function not meant for picklists.
    - Solution: Replace direct comparisons with ISPICKVAL.
        - Incorrect: `Status__c = “Open"`
        - Correct: `ISPICKVAL( Status__c, "Open" )`
- Error: Incorrect number of parameters for function ‘ISPICKVAL()’ or generic syntax errors
    - Likely Cause: You included an equals sign (=) inside the parentheses.
    - Solution: Use a comma to separate the field from the value.
        - Incorrect: `ISPICKVAL( Status__c = "Open" )`
        - Correct: `ISPICKVAL( Status__c, "Open" )`
- Error: Formula is valid but doesn’t work (returns FALSE when it should be TRUE)
    - Likely Cause: You used the picklist label (what the user sees) instead of the API name (what the system uses). Picklist labels are often different from the underlying API name.
    - Solution: Check the picklist values in the field settings and make sure that your formula uses the exact API name (for example, In\_Progress instead of In Progress).

## Get More Information

- [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&release=264.0.0&type=5 "Use these operators and functions when building formulas. All functions are available everywhere that you can include a formula, such as formula fields, validation rules, approval processes, and workflow rules, unless otherwise specified.") for the complete function reference library, with syntax and examples for each function.
- [Find Examples of Advanced Formulas](https://help.salesforce.com/s/articleView?id=platform.useful_advanced_formulas.htm&release=264.0.0&type=5 "Review sample formulas for sales, service, financial, employee-services, and integration scenarios. Examples cover commissions and discounts, cross-object references, date and time calculations, image links, data completeness, and more. Adapt the formulas to your fields and business requirements.") for complex formula examples organized by business use cases.
- [Examples of Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_useful_field_validation_formulas.htm&release=264.0.0&type=5 "Review examples of validation rules for various types of apps that you can use and modify for your own purposes. Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record.") for validation rule examples, including many that use picklist field data.

#### See Also

- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")