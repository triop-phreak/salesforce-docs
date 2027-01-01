---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c54d373ad929112e375dc7faaf73be1a04081a4c2d7f786693b7a036ffed460a
title: Reactive Screen Flow Formula Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_reactive_screen_flow_formula_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_reactive_screen_flow_formula_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 053a891115e546a84fe342abb176b78d02566c16f4d6892dfe97eeb19ba6b0e7
description: A subset of the formula operators supported in screen flows support reactivity.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Reactive Screen Flow Formula Operators

A subset of the formula operators supported in screen flows support reactivity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

When a formula with these operators references components that support reactivity on the same screen, the flow recalculates the formula in real time when the values of the referenced components change.

| Supported Formula Operators and Functions | Type |
| --- | --- |
| + | Math Operator |
| \- | Math Operator |
| \* | Math Operator |
| / | Math Operator |
| ^ | Math Operator |
| \= | Logical Operator |
| <> | Logical Operator |
| < | Logical Operator |
| \> | Logical Operator |
| <= | Logical Operator |
| \>= | Logical Operator |
| & and + (Concatenate) | Text Operator |
| ADDMONTHS | Date and Time Function |
| DATE | Date and Time Function |
| DATEVALUE | Date and Time Function |
| DATETIMEVALUE | Date and Time Function |
| DAY | Date and Time Function |
| MONTH | Date and Time Function |
| NOW | Date and Time Function |
| TODAY | Date and Time Function |
| WEEKDAY | Date and Time Function |
| YEAR | Date and Time Function |
| AND | Logical Function |
| BLANKVALUE | Logical Function |
| CASE | Logical Function |
| IF | Logical Function |
| ISBLANK | Logical Function |
| ISNULL | Logical Function |
| ISNUMBER | Logical Function |
| NOT | Logical Function |
| NULLVALUE | Logical Function |
| OR | Logical Function |
| ABS | Math Function |
| CEILING | Math Function |
| EXP | Math Function |
| FLOOR | Math Function |
| LN | Math Function |
| LOG | Math Function |
| MAX | Math Function |
| MCEILING | Math Function |
| MFLOOR | Math Function |
| MIN | Math Function |
| MOD | Math Function |
| ROUND | Math Function |
| SQRT | Math Function |
| BEGINS | Text Function |
| CONTAINS | Text Function |
| FIND | Text Function |
| LEFT | Text Function |
| LEN | Text Function |
| LOWER | Text Function |
| MID | Text Function |
| RIGHT | Text Function |
| SUBSTITUTE | Text Function |
| TEXT | Text Function |
| TRIM | Text Function |
| UPPER | Text Function |
| VALUE | Text Function |
| TIMENOW | Time Function |
| TIMEVALUE | Time Function |
| HOUR | Time Function |
| MINUTE | Time Function |
| SECOND | Time Function |
| MILLISECOND | Time Function |
| INCLUDES | Advanced Function |

## Considerations

- Reactivity isn’t supported on cross-object formulas, which are formulas that span two related objects and reference merge fields on those objects. For example, consider an Account selected in a Data Table. The account Name, for example `myContactDataTable.FirstSelectedRow.Account.Name`, isn’t reactive and doesn’t appear in any components referenced on the same screen.
- If a reactive formula relies on a field with an initial value of `null`, the flow doesn’t calculate the formula until the user supplies a value. To ensure that your reactive formulas function as expected, consider null values in your configuration. If needed, use the `BLANKVALUE` formula operator to set null values to zero: `BLANKVALUE({!resource},0)`.
- Reactive formulas are limited to 3,900 characters. When you save a formula, Salesforce adds characters to ensure that the formula functions properly. Consequently, your formula can exceed the character limit even if the number of characters you supplied is below the limit. If you exceed the character limit, reactivity isn’t supported.