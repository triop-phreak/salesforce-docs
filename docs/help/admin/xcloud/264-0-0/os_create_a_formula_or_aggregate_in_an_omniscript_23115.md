---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 860f9a5de6d70ac2c178abd221a87494a9ace594b2642bb289968192eb0ece3e
title: Create a Formula or Aggregate in an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_formula_or_aggregate_in_an_omniscript_23115.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7e65b71e70b36125d5d09798ff945ef8c855fc8d6da20712acc072faf72b618
description: Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.
products:
  - Omnistudio
release: "264"
---
# Create a Formula or Aggregate in an Omniscript

Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.

Formula and Aggregate elements support the following constants and types:

- Omniscript elements and JSON nodes, passed in as merge fields—for example, %Element1% or %JSONnode1%
- Numbers and integers—for example, 5 + 3.145
- String literals wrapped in quotes—for example, ' "ABC" + "DEF" '
- Booleans—for example, true || false
- Arrays—for example, "\[1,2, 3, 4, 5\]"
- Dates—for example, 2/3/24
    
    Formulas with a **Data Type** of Date are interpreted according to the **Date Format**, using the [Day.js](https://opencollective.com/dayjs) library. To prevent a date from being interpreted, set the **Data Type** to Text.
- Null

The elements behave similarly in an Omniscript. However, the Aggregate element should be used for aggregation purposes, such as averaging or summing elements. Formula elements can use both [Supported Formula Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Formula fields in Omniscript support the following operators:") and [Omniscript Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "You can add functions to the Aggregate and Formula elements in Omniscripts.") . For example, you may want to determine a contract end date by adding 365 days to a date element. You could do this by using the example formula below:

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

example

DATE(YEAR(%DateElement%), MONTH(%DateElement%), DAYOFMONTH(%DateElement%) +365)

If you would like to set a date one week from today's date, you could do so by using the example formula below:

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

example

DATE(YEAR(TODAY()), MONTH(TODAY()), DAYOFMONTH(TODAY()) +7)

1. From the elements panel, drag a Formula or Aggregate element onto the script structure.
2. In the properties panel, under Expression, add Omniscript functions by clicking on the function name;
    
    The function pre-populates in the Expression section. To add Omniscript elements inside of the function, use merge fields by enclosing the element in percentage (%) signs.
3. If you plan to use this element in a repeatable block, see [Evaluate Elements in Repeatable Blocks](https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks_21869.htm&release=264.0.0&type=5 "Suppose you place an element in a repeatable block (a Block or an Edit Block) and you want to access data that is calculated in a different element. The method that you use to access the data depends on whether the element containing the data is within or outside the same repeatable block in the Omniscript. Review guidelines and examples for the Formula element and for the Select element, which is used to add a dependent picklist to an Omniscript.").
4. If you are using a Formula element, continue to build the formula using [Supported Formula Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Formula fields in Omniscript support the following operators:") in the Expression text box.
5. If the element should not appear on the Omniscript UI, click **Hide**.
6. Create additional elements that depend on the results of the Formula.
    
    See [Create Dynamic Forms Using the Conditional View Property](https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&release=264.0.0&type=5 "With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.") and [Display Messaging in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_display_messages_in_omniscripts_19551.htm&release=264.0.0&type=5 "Display comments, requirements, and success and warning messaging depending on whether the validate expression returns True or False. Configure the Messaging element after creating an element, such as a formula or aggregate, to display validation messages in the OmniScript. Merge fields are supported in messages.").
7. To test the Formula or Aggregate, click **Preview**.

- **[Supported Formula Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5)**  
    Formula fields in Omniscript support the following operators:
- **[Omniscript Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5)**  
    You can add functions to the Aggregate and Formula elements in Omniscripts.

## Supported Formula Operators

Formula fields in Omniscript support the following operators:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e284">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e290">
                  <p style="margin-bottom:0;">Meaning</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">+</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Addition</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">-</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Subtraction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">*</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Multiplication</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">/</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Division</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">^</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Power</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">=</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Equals</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&lt;&gt;</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Not equals</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&gt;</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Greater than</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&lt;</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Less than</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&gt;=</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Greater than or equal to</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&lt;=</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Less than or equal to</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">&amp;&amp;</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">And</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">||</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Or</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e284 ">
                  <p style="margin-bottom:0;">( )</p>
                </td>

                <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e290 ">
                  <p style="margin-bottom:0;">Parentheses</p>
                </td>

              </tr>
            </tbody>
          </table>

For information on supported functions in Omniscript, see [Create a Formula or Aggregate in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date."). For information on adding a Formula field to an Omniscript, see [Create a Formula or Aggregate in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.").

## Omniscript Functions

You can add functions to the Aggregate and Formula elements in Omniscripts.

For a list of functions for Omnistudio Data Mappers and Integration Procedures, see [Supported Data Mapper and Integration Procedure Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_functions.htm&release=264.0.0&type=5 "Use functions to evaluate and manipulate data in formulas for Omnistudio Data Mappers and Integration Procedures. For example, functions can perform conditional operations that take different actions depending on the values you pass them. They can invoke queries and other functions, and they can operate on numbers, dates and times, strings, lists and arrays, and JSON objects.").

To view a list of supported formula operators that can be used with the Formula element, see [Create a Formula or Aggregate in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.").

The tables below detail the different available Omniscript functions and how they work.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Conversion Functions">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e594">
                  <p style="margin-bottom:0;">Function Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e600">
                  <p style="margin-bottom:0;">Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e606">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">ABS(number)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p style="margin-bottom:0;">ABS(%Friends%) == 6.52534</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Returns the absolute value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">BOOLEAN(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">&nbsp;</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Returns true or false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">CURRENCY(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">&nbsp;</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Returns value formatted for currency. 12345 would display as 12,345.00. If you
                    add a decimal value such as 1.2345, by default, the field shows the value 1.23,
                    with two decimal points. If you require all decimal values to be shown, add a
                    value to the Mask field. In this example, the value <kbd>#.####</kbd>
                    in the Mask field will show all four decimal values. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">INTEGER(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p>INTEGER(%Friends%) == 6</p>
                  <p style="margin-bottom:0;">INTEGER("12.5") == 12</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Converts the number given into an integer with no decimal places. Does
                    not round the number up. Also accepts a string.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">NULL</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">&nbsp;</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Renders an object's value null.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">NUMBER(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p style="margin-bottom:0;">NUMBER(%Friends%) == 128</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Converts a string into a number.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">POW(number, exponent)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p style="margin-bottom:0;">POW(%Friends%, 3) == 274.625</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Returns exponent value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">RANDOM()</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p style="margin-bottom:0;">RANDOM()</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Returns a random number between zero and one. This function is commonly
                    used in A/B testing. The RANDOM() function does not accept
                    parameters.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e594 ">
                  <p style="margin-bottom:0;">ROUND(number, decimalPlaces)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e600 ">
                  <p style="margin-bottom:0;">ROUND(%Friends%, 3) == 6.525</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e606 ">
                  <p style="margin-bottom:0;">Rounds number to certain defined number of decimal places.</p>
                </td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Conditional Functions">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e817">
                  <p style="margin-bottom:0;">Function Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e823">
                  <p style="margin-bottom:0;">Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e829">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">AND();</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p style="margin-bottom:0;">IF((%reset%="Yes" AND( %reboot%="Yes")), "Closed", "Escalated")</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">
                  <p style="margin-bottom:0;">Logical operator that performs a function if all conditions are both
                    met.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">COUNTIF(values, expression_or_value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p style="margin-bottom:0;">COUNTIF(%MyArray%, &gt;10)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">
                  <p style="margin-bottom:0;">Returns a count of the number of repeated elements if a condition is
                    met.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">EQUALS( Field_Name, 'Condition')</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p>IF(</p>
                  <p>EQUALS(%Department%,'401(k)'),</p>
                  <p>"Then Result",</p>
                  <p>"Else Result"</p>
                  <p style="margin-bottom:0;">)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">
                  <p style="margin-bottom:0;">The EQUALS function is used when comparing a field to a particular value
                    or another field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">IF(EXPRESSION,THEN, ELSE)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p style="margin-bottom:0;">IF((%reset%="Yes" || %reboot%="Yes"), "Closed", "Escalated")</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">
                  <p style="margin-bottom:0;">If EXPRESSION evaluates to True, THEN is returned, otherwise ELSE is
                    returned.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">OR()</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p style="margin-bottom:0;">IF((%reset%="Yes" OR( %reboot%="Yes")), "Closed", "Escalated")</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e817 ">
                  <p style="margin-bottom:0;">SUMIF(values, expression_or_value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e823 ">
                  <p style="margin-bottom:0;">SUMIF(%MyArray%, &gt;5)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e829 ">
                  <p style="margin-bottom:0;">Returns the sum of all comma-separated elements and value if a condition
                    is met.</p>
                </td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Text Functions">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e992">
                  <p style="margin-bottom:0;">Function Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e998">
                  <p style="margin-bottom:0;">Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1004">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">CASE(value, $CASE)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p>CASE(%Name%, UPPER) == "TONY JONES"</p>
                  <p>CASE(%Name%, LOWER) == "tony jones"</p>
                  <p>CASE(%Name%, SENTENCE) == "Tony jones"</p>
                  <p style="margin-bottom:0;">CASE(%Name%, TITLE) == "Tony Jones"</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">
                  <p style="margin-bottom:0;">Changes case based on $CASE type. $CASE must be LOWER, UPPER, SENTENCE,
                    or TITLE.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">CONCATENATE(value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p style="margin-bottom:0;">CONCATENATE(%FirstName%, " ", %LastName%) == "Tony Jones"</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">
                  <p style="margin-bottom:0;">Concatenates the elements/strings together into a single string.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">CONTAINS(input_string,value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p style="margin-bottom:0;">CONTAINS(%FirstName%, "Tony") == True</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">
                  <p style="margin-bottom:0;">Evaluates if a value is contained within a string.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">SPLIT(text, splitToken, limit);</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p style="margin-bottom:0;">SPLIT("Tony Jones", " ", 2) == "Tony", "Jones"</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">STRING(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p style="margin-bottom:0;">STRING(%Friends%) == "6.5"</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">
                  <p style="margin-bottom:0;">Converts any value into a String.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e992 ">
                  <p style="margin-bottom:0;">SUBSTRING(text, startIndex, endIndex)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e998 ">
                  <p style="margin-bottom:0;">SUBSTRING("Substring!", 3, 9) == "string"</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1004 ">
                  <p style="margin-bottom:0;">Extracts the characters from a string between two specified indexes and
                    returns the value.</p>
                </td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Date Functions">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1163">
                  <p style="margin-bottom:0;">Function Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1169">
                  <p style="margin-bottom:0;">Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1175">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">AGE(dateOfBirth)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">AGE(%Birthdate%) == 7</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Returns an age (in years) with the given date of birth on today's date.
                    Use the Date element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">AGEON(dateOfBirth, futureDate)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">AGEON(%Birthdate%,"07-09-2024") == 16</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">The age of someone (in years) with the given date of birth on a future
                    date. Use the Date element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">DATE(value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">DATE(%DOB%) == Wed Jul 19 1978 16:00:00 GMT-0700 (PDT)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Use a Date element. Returns full JavaScript format.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">DATEDIFF(date1, date2)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">DATEDIFF(%DOB%,%TODAY%) == 13559</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">The difference between 2 dates in days. The value will always be a
                    positive integer. Use the Date element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">DAYOFMONTH(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">DAYOFMONTH(%TODAY%) == 2</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Returns the day of the month. Use the Date element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">DAYOFWEEK(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">DAYOFWEEK(%TODAY%) == 4</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Returns the day of the week as an integer. Monday is 1, Sunday is 7.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">HOUR(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">&nbsp;</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Return the current hour according to local time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">MINUTE(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">&nbsp;</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Return the current minute according to local time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">MOMENT()</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">MOMENT(%policyStartDate%).add(1, 'year').subtract(1, 'day')</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p>Returns the moment object of <a href="https://momentjs.com/" target="_blank">Moment.js</a>
                  </p>
                  <p style="margin-bottom:0;">This can be used to perform complex date formatting, calculations,
                    manipulation, comparisons, <em>etc.</em> The MOMENT() function must contain
                    parameters, for example, MOMENT(NOW()). Appending .calendar() to this
                    function is a recommended best practice.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">MONTH(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">MONTH(%TODAY%) == 9</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">The month of the year as an integer. Use the Date element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">NOW()</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">NOW() == Thu Aug 27 2019 16:32:00 GMT -0700 (PDT)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p>Returns current date and time in full JavaScript format. Milliseconds are
                    always set to 0.</p>
                  <p style="margin-bottom:0;">The $Vlocity.NOW environment variable applies the user or org time zone,
                    while the NOW() function applies UTC time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">TODAY()</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">TODAY() == Thu Aug 27 2019 00:00:00 GMT -0700 (PDT)</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Returns today's date. The time is always set to midnight</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1163 ">
                  <p style="margin-bottom:0;">YEAR(date)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1169 ">
                  <p style="margin-bottom:0;">YEAR(%TODAY%) == 2019</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1175 ">
                  <p style="margin-bottom:0;">Returns the year of the date as an integer. Use the Date element.</p>
                </td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Aggregate Functions">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1482">
                  <p style="margin-bottom:0;">Function Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1488">
                  <p style="margin-bottom:0;">Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23376e1494">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">ARRAY(value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p>ARRAY(%Child1%,%Child2%,</p>
                  <p style="margin-bottom:0;">%Child3%,%Child4%) == [4,3,1,2]</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Returns an array of the value of the elements.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">AVERAGE(array)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">AVERAGE(%Age%) == 2.5</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Aggregate: returns the average mean value of the numbers provided. Use a
                    repeating element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">AVERAGE(value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p>AVERAGE(%Child1%,%Child2%,</p>
                  <p style="margin-bottom:0;">%Child3%,%Child4%) == 2.5</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Returns the average mean value of the numbers provided.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">COUNT(array)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">COUNT(%Age%) == 4</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Aggregate: Returns a count of the number of repeated elements.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">EXISTS(array_or_value, expression_or_value)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">EXISTS([%FirstName%,%LastName%], "Tony") == true</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Returns true if the given value exists in one or more elements. For
                    Aggregate, enter the name of a repeating element—for example
                    EXISTS(%FirstName%,"Tony"), where FirstName is repeatable.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">MAX(array)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">MAX(%AGE%) == 4</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Aggregate: Returns the largest value in the numbers provided. Use a
                    repeating element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">MAX((value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p>MAX(%Child1%,%Child2%,</p>
                  <p style="margin-bottom:0;">%Child3%,%Child4%) == 4</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Returns the largest value in the group of elements provided.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">MIN(array)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">MIN(%AGE%) == 1</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Aggregate: returns the smallest value in the numbers provided. Use a
                    repeating element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">MIN((value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p>MIN(%Child1%,%Child2%,</p>
                  <p style="margin-bottom:0;">%Child3%,%Child4%) == 1</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Returns the smallest value in the group of elements provided.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">SUM(array)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p style="margin-bottom:0;">SUM(%AGE%) == 10</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p style="margin-bottom:0;">Aggregate: returns the sum of all values in the repeatable element.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1482 ">
                  <p style="margin-bottom:0;">SUM(value1, value2, ..., valueN)</p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1488 ">
                  <p>SUM(%Child1%,%Child2%,</p>
                  <p style="margin-bottom:0;">%Child3%,%Child4%) == 10</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e1494 ">
                  <p>Returns the sum of all comma-separated elements and values.</p>
                  <p style="margin-bottom:0;">Note that
                    when you use a Formula input in an Omniscript with the SUM formula, the Expression
                    text box defaults the precision of decimal values to two. This occurs even if you
                    specify the desired number of decimal values in your formula. For instance, if you
                    use the formula <code>ROUND(SUM(4.216546546,5.55463551),7)</code>, the result
                    is 9.77 instead of 9.7711821. To get precise decimal points, use the ROUND formula
                    with a + (plus) sign instead. For instance, you can use the formula
                    <code>ROUND(4.216546546+5.55463551,7)</code> instead of the one in the
                    previous example to get the desired precision.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>