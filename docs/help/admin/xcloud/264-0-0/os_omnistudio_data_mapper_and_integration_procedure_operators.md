---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e687004b6c3601d62090c19f5d985f3b21fd2a8fccbe36250a2b729d147c57d
title: Supported Data Mapper and Integration Procedure Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_data_mapper_and_integration_procedure_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7e3c7bb611468ff3ceaac4c49bca0cd325282bfb02888ac098c3b54c8babc2
description: Use operators to develop more complex formulas for Omnistudio Data Mappers and Integration Procedures. For example, operators can perform logical, comparison, or mathematical operations on values in expressions. Operators are evaluated according to a strict precedence.
products:
  - Omnistudio
release: "264"
---
# Supported Data Mapper and Integration Procedure Operators

Use operators to develop more complex formulas for Omnistudio Data Mappers and Integration Procedures. For example, operators can perform logical, comparison, or mathematical operations on values in expressions. Operators are evaluated according to a strict precedence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note These operators work with formulas for Omnistudio Data Mappers and Integration Procedures. For information about operators that you can use with Omniscript formulas and aggregates, see [Create a Formula or Aggregate in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.").

- **[Omnistudio Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_operators.htm&release=264.0.0&type=5)**  
    Omnistudio operators are grouped into categories: logical, comparison, mathematical, string, and precedence. The categories reflect the role each type of operator performs in a Data Mapper or Integration Procedure formula.
- **[Omnistudio Operator Precedence](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_operators.htm&release=264.0.0&type=5)**  
    Precedence indicates the order in which the engine evaluates Omnistudio operators in expressions in Data Mapper and Integration Procedure formulas.

## Omnistudio Operators

Omnistudio operators are grouped into categories: logical, comparison, mathematical, string, and precedence. The categories reflect the role each type of operator performs in a Data Mapper or Integration Procedure formula.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Documentation about Omnistudio operators was updated Summer '25:

- The `=` operator is an equality operator, not an assignment operator.
- All string comparisons with operators are case-insensitive. For strings, the `==`, `=`, and `~=` operators return the same results.
- The `NOT` logical complement operator was added to the documentation.
- The `%` remainder operator was removed from the documentation.

Logical operators return either true or false depending on the values and expressions they evaluate. They don't accept `NULL` values, and they can never return `NULL`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e166">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e172">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e178">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e166 ">
                  <p><code>&amp;&amp;</code></p>
                  <p style="margin-bottom:0;"><code>AND</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e172 ">
                  <p><code>x &amp;&amp; y</code></p>
                  <p style="margin-bottom:0;"><code>x AND y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e178 ">
                  <p style="margin-bottom:0;"><strong>AND logical operator.</strong> If both <code>x</code> and <code>y</code>
                    evaluate to true, the expression evaluates to true. Otherwise, the expression
                    evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e166 ">
                  <p><code>||</code></p>
                  <p style="margin-bottom:0;"><code>OR</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e172 ">
                  <p><code>x || y</code></p>
                  <p style="margin-bottom:0;"><code>x OR y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e178 ">
                  <p style="margin-bottom:0;"><strong>OR logical operator.</strong> If both <code>x</code> and <code>y</code>
                    evaluate to false, the expression evaluates to false. Otherwise, the expression
                    evaluates to true.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e166 ">
                  <p style="margin-bottom:0;"><code>NOT</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e172 ">
                  <p><code>NOT(x)</code></p>
                  <p style="margin-bottom:0;"><code>NOT(x == y)</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e178 ">
                  <p style="margin-bottom:0;"><strong>Logical complement operator.</strong> Inverts the value of a Boolean value or expression
                    so that true becomes false and false becomes true. If <code>x</code> is true, the
                    operator inverts its Boolean value to false. If <code>x</code> is equal to
                    <code>y</code>, the operator inverts the evaluation of the expression to false.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

Comparison operators return either true or false depending on the values and expressions they evaluate. All mathematical comparisons are based on numeric value. All string comparisons are case-insensitive and lexicographical. Comparison operators treat dates and times as strings, so don't rely on them to compare dates and times. A comparison can never return `NULL`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e327">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e333">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e339">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p style="margin-bottom:0;"><code>&gt;</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p style="margin-bottom:0;"><code>x &gt; y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Greater than operator.</strong> If <code>x</code> is greater than <code>y</code>,
                    the expression evaluates to true. Otherwise, the expression evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p style="margin-bottom:0;"><code>&gt;=</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p style="margin-bottom:0;"><code>x &gt;= y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Greater than or equal to operator.</strong> If <code>x</code> is greater than
                    or equal to <code>y</code>, the expression evaluates to true. Otherwise, the
                    expression evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p style="margin-bottom:0;"><code>&lt;</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p style="margin-bottom:0;"><code>x &lt; y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Less than operator.</strong> If <code>x</code> is less than <code>y</code>,
                    the expression evaluates to true. Otherwise, the expression evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p style="margin-bottom:0;"><code>&lt;=</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p style="margin-bottom:0;"><code>x &lt;= y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Less than or equal to operator.</strong> If <code>x</code> is less than or
                    equal to <code>y</code>, the expression evaluates to true. Otherwise, the
                    expression evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p><code>==</code></p>
                  <p style="margin-bottom:0;"><code>=</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p><code>x == y</code></p>
                  <p style="margin-bottom:0;"><code>x = y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Equality operator.</strong> If <code>x</code> is equal to <code>y</code>,
                    the expression evaluates to true. Otherwise, the expression evaluates to false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e327 ">
                  <p><code>!=</code></p>
                  <p style="margin-bottom:0;"><code>&lt;&gt;</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e333 ">
                  <p><code>x != y</code></p>
                  <p style="margin-bottom:0;"><code>x &lt;&gt; y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e339 ">
                  <p style="margin-bottom:0;"><strong>Inequality operator.</strong> If <code>x</code> is not equal to <code>y</code>,
                    the expression evaluates to true. Otherwise, the expression evaluates to false.</p>
                </td>

              </tr>
            </tbody>
          </table>

Mathematical operators return a number, which can be an integer or a decimal value. If either operand is a decimal value, the result is a decimal value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e573">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e579">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e585">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e573 ">
                  <p style="margin-bottom:0;"><code>+</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e579 ">
                  <p style="margin-bottom:0;"><code>x + y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e585 ">
                  <p style="margin-bottom:0;"><strong>Addition operator.</strong> Adds the value of <code>x</code> to the value of
                    <code>y</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e573 ">
                  <p style="margin-bottom:0;"><code>-</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e579 ">
                  <p style="margin-bottom:0;"><code>x - y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e585 ">
                  <p style="margin-bottom:0;"><strong>Subtraction operator.</strong> Subtracts the value of <code>x</code> from the
                    value of <code>y</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e573 ">
                  <p style="margin-bottom:0;"><code>*</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e579 ">
                  <p style="margin-bottom:0;"><code>x * y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e585 ">
                  <p style="margin-bottom:0;"><strong>Multiplication operator.</strong> Multiplies the value of <code>x</code> by the
                    value of <code>y</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e573 ">
                  <p style="margin-bottom:0;"><code>/</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e579 ">
                  <p style="margin-bottom:0;"><code>x / y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e585 ">
                  <p style="margin-bottom:0;"><strong>Division operator.</strong> Divides the value of <code>x</code> by the value of
                    <code>y</code>. If the operation results in a fraction, the result is a decimal
                    value.
                  </p>
                </td>

              </tr>

              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e573 ">
                  <p style="margin-bottom:0;"><code>^</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e579 ">
                  <p style="margin-bottom:0;"><code>x ^ y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e585 ">
                  <p style="margin-bottom:0;"><strong>Exponential operator.</strong> Raises the value of <code>x</code> to the power
                    of <code>y</code>. For example, <code>2 ^ 3</code> results in <code>8</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>

String operators return either true or false depending on the strings they evaluate. They don't accept NULL values, and they can never return NULL.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e776">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e782">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e788">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e776 ">
                  <p style="margin-bottom:0;"><code>LIKE</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e782 ">
                  <p style="margin-bottom:0;"><code>x LIKE y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e788 ">
                  <p style="margin-bottom:0;"><strong>Case-insensitive substring operator.</strong> If <code>x</code> contains <code>y</code>
                    (if <code>y</code> is a substring of <code>x</code>), the expression returns true.
                    Otherwise, it returns false. For example, <code>"ABC" LIKE "A"</code> and
                    <code>"ABC" LIKE "a"</code> both return true.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e776 ">
                  <p style="margin-bottom:0;"><code>NOTLIKE</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e782 ">
                  <p style="margin-bottom:0;"><code>x NOTLIKE y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e788 ">
                  <p style="margin-bottom:0;"><strong>Case-insensitive substring complement operator.</strong> If <code>x</code> does not contain
                    <code>y</code> (if <code>y</code> is not a substring of <code>x</code>), the
                    expression returns true. Otherwise, it returns false. For example, <code>"ABC" NOTLIKE "A"</code>
                    and <code>"ABC" NOTLIKE "a"</code> both return false.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e776 ">
                  <p style="margin-bottom:0;"><code>~=</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e782 ">
                  <p style="margin-bottom:0;"><code>x ~= y</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e788 ">
                  <p style="margin-bottom:0;"><strong>Case-insensitive string equality operator.</strong> If <code>x</code> and <code>y</code>
                    are the same string regardless of case, the expression returns true. Otherwise, it returns
                    false. For example, <code>"ABC" ~= "abc"</code> returns true.</p>
                </td>

              </tr>
            </tbody>
          </table>

The precedence operator causes an expression to be evaluated with higher precedence.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e940">
                  <p style="margin-bottom:0;">Operator</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e946">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e952">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e940 ">
                  <p style="margin-bottom:0;"><code>( )</code></p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e946 ">
                  <p><code>(x = y)</code></p>
                  <p style="margin-bottom:0;"><code>(x + y)</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e952 ">
                  <p style="margin-bottom:0;"><strong>Precedence operator.</strong> Elevates the precedence of the expression <code>x</code>
                    so that it's evaluated first in a compound expression. Precedence operators can be nested.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Omnistudio Operator Precedence

Precedence indicates the order in which the engine evaluates Omnistudio operators in expressions in Data Mapper and Integration Procedure formulas.

Operators in higher rows have precedence over operators in lower rows. For example, the `()` operator appears in the top row of the table and has a precedence value of 1. It is always given the highest precedence. Operators in the same row have equivalent precedence; in an expression, they're evaluated left to right in the order in which they appear.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e1042">
                  <p style="margin-bottom:0;">Precedence</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e1048">
                  <p style="margin-bottom:0;">Operators</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75555e1054">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>( )</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Precedence operator</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">2</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>NOT</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Logical complement operator</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">3</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>^</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Exponential operator</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">4</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>*  /</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Multiplication and division operators

                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">5</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>+  -</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Addition and subtraction operators</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">6</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>&gt;  &gt;=  &lt;  &lt;=</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Greater-than and less-than comparison operators</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">7</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>==  = !=  &lt;&gt;</code>

                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">Equality and inequality comparison operators</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">8</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>LIKE  NOTLIKE  ~=</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">String comparison operators</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">9</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>&amp;&amp;  AND</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">AND logical operators</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Precedence" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1042 ">
                  <p style="margin-bottom:0;">10</p>
                </td>

                <td data-label="Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1048 ">
                  <p style="margin-bottom:0;"><code>||  OR</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75555e1054 ">
                  <p style="margin-bottom:0;">OR logical operators</p>
                </td>

              </tr>

            </tbody>
          </table>