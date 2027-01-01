---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e0d5c4fc7d9a5e1652500df57bc33506307820dc8c4678d7d180dea8431fee7
title: Operators and Functions in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/operators_and_functions_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.operators_and_functions_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66a5489b8065a023d88c6c7d0b5d448c364d88888709f0d12cbc1e6c66835a02
description: Formulas in expression sets support logical, comparison, mathematical, and string operators, and functions for dates and numbers.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Operators and Functions in Expression Sets

Formulas in expression sets support logical, comparison, mathematical, and string operators, and functions for dates and numbers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

## Supported Operators in Expression Sets

Mathematical operators take precedence over comparison and string operators, which take precedence over logical operators. Within mathematical operators, `^` and `%` have the highest precedence, followed by `*` and `/`, then `+` and `-`. When precedences are equal, operations are performed from left to right. You can use parentheses, `( )`, to explicitly specify precedence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Always include a space before and after an operator.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Logical and Comparison">
        <caption>Logical and Comparison</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e103">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e106">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>&amp;&amp;</code>
              </p>
              <p style="margin-bottom:0;">
                <code>AND</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if all the joined expressions are true. For example, <code>A AND B</code> returns true if both A and B are
              true.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>||</code>
              </p>
              <p style="margin-bottom:0;">
                <code>OR</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if one of the joined expressions is true. For example, <code>A AND B</code> returns true if either A or B is
              true.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <code>=</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">Assigns the value of the second expression to the first expression. For
              example, <code>A = 2</code> sets the value of A to
              2.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>==</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Equals</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the values of the first and second expressions are equal. For example,
              <code>2 == 2</code> returns true.
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>!=</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Not
                    Equals</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the values of the first and second expressions aren’t equal. For
              example, <code>3 != 2</code> returns true.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>&gt;</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Greater Than</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the first expression has a greater value than the second. For example,
              <code>3 &gt; 2</code> returns true.
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>&gt;=</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Greater Than or Equal</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the first expression has a greater value than the second or if the
              values are equal. For example, both <code>3 &gt;= 2</code> and
              <code>2 &gt;= 2</code> return true.
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>&lt;</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Less
                    Than</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the second expression has a greater value than the first. For example,
              <code>2 &lt; 3</code> returns true.
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <p>
                <code>&lt;=</code>
              </p>
              <p style="margin-bottom:0;">
                <code>Less
                    Than or Equal</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the second expression has a greater value than the first or if the
              values are equal. For example, both <code>2 &lt;= 3</code>
              and <code>2 &lt;= 2</code> return true.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <code>Is Null</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the value of a resource is null.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 ">
              <code>Is Not Null</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">True if the value of a resource isn’t null.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e103 "><code>If</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e106 ">
              <p>Returns a given value if true and another value if false.</p>
              <p><code>IF(logical_test, value_if_true, value_if_false)</code>where
                <code>logical_test</code> is the expression you want evaluated;
                <code>value_if_true</code> is the value you want returned if the expression
                is true; <code>value_if_false</code> is the value you want returned if the
                expression is false.
              </p>
              <p>Make sure your <code>value_if_true</code> and <code>value_if_false</code>
                expressions are the same data type.</p>
              <ul>
                <li>Example 1: Filtering a list of phones to show only Apple phones.
                  <p>IF(phones:brand == “Apple”, phones:name, null)</p>
                </li>

                <li>Example 2: Removing the dollar sign for calculations<p>IF(SUBSTRING(price,0,1)
                    == “$”, SUBSTRING(price,1),price)</p>
                </li>

                <li>Example 3: Setting a discount value for drivers under 25 if they are good
                  students, and drivers over 25 if they refer two or more people. <p>IF(DriverAge
                    &gt;= 25, IF(FriendsReferred &gt;= 2, true, false), IF(GPA &gt;= 3.0, true,
                    false))</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mathematical">
        <caption>Mathematical</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e409">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e412">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <code>+</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Adds two numbers.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <p style="margin-bottom:0;">
                <code>-</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Subtracts the second number from the first.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <code>*</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Multiplies two numbers.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <code>/</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Divides the first number by the second.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <code>%</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Returns the percentage of the first number specified by the second number. For
              example, <code>50 % 20</code> returns 10.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e409 ">
              <code>^</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e412 ">Returns the power of the first number specified by the second number. For
              example, <code>2 ^ 3</code> returns 8.</td>

          </tr>
        </tbody>
      </table>

## Supported Functions in Expression Sets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Aggregate">
        <caption>Aggregate</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e527">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e530">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e533">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e527 "><code>LISTAVG</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e530 ">
              <p>Returns the average of numeric (Number, Currency, Percent) values in a list
                variable.</p>
              <p style="margin-bottom:0;">This function is applicable to context definition tags, which are used
                as list variables in expression set versions.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e533 ">
              <p><code>LISTAVG(<var>OrderAmount</var>)</code>,
                where <code><var>OrderAmount</var></code> is a list
                variable of Currency data type that contains multiple records of order amount.</p>
              <p style="margin-bottom:0;">The
                function returns the average of all the values in the list variable. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e527 "><code>LISTSIZE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e530 ">
              <p>Returns the number of items in a list.</p>
              <p style="margin-bottom:0;">This function is applicable to context
                definition tags, which are used as list variables in expression set
                versions.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e533 ">
              <p><code>LISTSIZE(<var>ProductName</var>)</code>,
                where <code><var>ProductName</var></code> is a list
                variable of Text data type that contains multiple product names.</p>
              <p style="margin-bottom:0;">The function
                returns the total number of items or records in the ProductName
                variable.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e527 "><code>LISTSUM</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e530 ">
              <p>Returns the sum of numeric (Number, Currency, Percent) values in a list
                variable.</p>
              <p style="margin-bottom:0;">This function is applicable to context definition tags, which are used
                as list variables in expression set versions.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e533 ">
              <p><code>LISTSUM(<var>OrderAmount</var>)</code>,
                where <code><var>OrderAmount</var></code> is a list
                variable of Currency data type that contains multiple records of order amount.</p>
              <p style="margin-bottom:0;">The
                function returns the sum of all the values in the list variable. </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Date and Time">
        <caption>Date and Time</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e638">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e641">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e644">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>ADDDAY</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Adds the specified number of days to the specified date and returns the
              resulting date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>ADDDAY(<var>MyDate</var>, 100)</code>,
                where <var>MyDate</var> is a variable of the data type Date with the
                assigned value of <code>1999-01-01</code>.</p>
              <p style="margin-bottom:0;">The function returns <code>1999-04-11
                  00:00:00</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>ADDMONTH</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Adds the specified number of months to the specified date and returns the
              resulting date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>ADDMONTH(<var>MyDate</var>, 100)</code>,
                where <var>MyDate</var> is a variable of the data type Date with the
                assigned value of <code>1999-01-01</code>.</p>
              <p style="margin-bottom:0;">The function returns <code>2007-05-01
                  00:00:00</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>ADDYEAR</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Adds the specified number of years to the specified date and returns the
              resulting date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>ADDYEAR(<var>MyDate</var>, 100)</code>,
                where <var>MyDate</var> is a variable of the data type Date with the
                assigned value of <code>1999-01-01.</code></p>
              <p style="margin-bottom:0;">The function returns <code>2099-01-01
                  00:00:00</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>AGE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns the age for the specified birthdate.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>AGE(<var>Birthdate</var>)</code>, where
                <var>Birthdate</var> is a variable of the data type Date.
              </p>
              <p style="margin-bottom:0;">The function
                returns the age on the present date for the value assigned to the Birthdate
                variable.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>AGEON</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">For a given birth date, returns the age on a specified date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>AGEON(<var>Birthdate</var>,
                    <var>MyDate</var>)</code>, where <code>Birthdate</code> and <var>MyDate</var> are variables of the data type
                Date with the assigned values of <code>1999-01-01</code> and
                <code>2001-01-01</code> respectively.
              </p>
              <p style="margin-bottom:0;">The function
                returns <code>2</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>DATEDIFF</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns the number of days between two specified dates. If the first date is
              greater than the second date, the value is returned as a negative number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>DATEDIFF(<var>StartDate</var>,<var>EndDate</var>)</code>,
                where <var>StartDate</var> and <var>EndDate</var> are variables of
                the data type Date with the assigned values of <code>1900-01-1</code> and <code>2000-01-01</code>
                respectively.</p>
              <p style="margin-bottom:0;">The function returns <code>36524</code>.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>DATEVALUE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns the date value of a Date &amp; Time resource based on the timezone
              settings in your Salesforce org.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>DATEVALUE(<var>BirthDate</var>)</code>,
                where <code>BirthDate</code> is a resource of Date &amp;
                Time data type with the assigned value of <code>2003-05-31T12:15:20.123Z</code>. </p>
              <p style="margin-bottom:0;">The function returns <code>May 31, 2003</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>EOM</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">
              <p style="margin-bottom:0;">For a specified date, returns the date of the last day of the month.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>EOM(<var>MyDate</var>)</code>, where
                <code><var>MyDate</var></code> is a variable of
                the data type Date, with the assigned value of <code>1999-01-11</code>.
              </p>
              <p style="margin-bottom:0;">The function returns <code>1999-01-31</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>MONTH</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">For a specified date, returns the month as an integer (1-12).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>MONTH(<var>MyDate</var>)</code>, where
                <code><var>MyDate</var></code> is a variable of
                the data type Date, with the assigned value of <code>1999-01-11</code>.
              </p>
              <p style="margin-bottom:0;">The function returns <code>1</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>TODAY</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns today's date.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 "><code>TODAY</code>() returns today’s date.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>YEAR</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns the year of the specified date as an integer.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 ">
              <p><code>YEAR(<var>MyDate</var>)</code>, where
                <var>MyDate</var> is a variable of the data type Date, with the assigned
                value of <code>1999-01-11</code>.
              </p>
              <p style="margin-bottom:0;">The function returns
                <code>1999</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e638 "><code>NOW</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e641 ">Returns a date/time representing the current moment.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e644 "><code>NOW</code>() returns the current date and time.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Logical and Comparison">
        <caption>Logical and Comparison</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1021">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1024">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1027">Example</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>ISNULL</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">True if the value of a resource is null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 ">
              <p><code>ISNULL(<var>Example</var>)</code>, where
                <var>Example</var> is a variable without an assigned value.
              </p>
              <p style="margin-bottom:0;">The function
                returns <code>True</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>ISNOTNULL</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">True if the value of a resource isn’t null.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 ">
              <p><code>ISNOTNULL(<var>City</var>)</code>, where
                <var>City</var> is a variable with an assigned value of Mumbai.
              </p>
              <p style="margin-bottom:0;">The
                function returns <code>True</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>LIKE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">True if the second parameter contains the first parameter. </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 "><code>LIKE(’A’, ‘ABC’)</code> returns <code>true</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>NOTLIKE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">True if the second parameter doesn't contain the first parameter. </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 "><code>NOTLIKE(’A’, ‘ABC’)</code> returns <code>false</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>BEGINS</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">Determines if text begins with specific characters and returns TRUE if it does.
              Returns FALSE if it doesn't.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 "><code>BEGINS(<var>MyString</var>,<var>CompareText</var>)</code>,
              where <var>MyString</var>, and <var>CompareText</var> are variables
              of the data type Text . <code>BEGINS(““Expression
                  Set”,“Express”)</code>returns TRUE.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1021 "><code>ISNUMBER</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1024 ">Returns TRUE if the string is a number. Returns FALSE if a string isn’t a
              number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1027 "><code>ISNUMBER(<var>MyString</var>)</code>,
              where <var>MyString</var> is a variable of the data type Text . <code>ISNUMBER(“10”)</code>returns TRUE. <code>ISNUMBER(“tty”)</code>returns FALSE.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mathematical">
        <caption>Mathematical</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1200">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1203">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1206">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>ABS</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the absolute value of a number. The absolute value of a number is the
              number without its positive or negative sign.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">
              <p><code>ABS(<var>MyNumber</var>)</code>, where
                <var>MyNumber</var> is a variable of the data type Number with the
                assigned value of <code>-25</code>.
              </p>
              <p style="margin-bottom:0;">The function returns <code>25</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>AVG</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the average of two values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>AVG(3,5)</code> returns <code>4</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>EXP</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns a value for e raised to the power of a number you specify.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">
              <p><code>EXP(<var>Number</var>)</code>, where
                <var>Number</var> is a variable of the data type Number, with the assigned
                value of 5.
              </p>
              <p style="margin-bottom:0;">The function returns <code>148</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>LOG</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the base 10 logarithm or the power that the number 10 must be raised to
              for returning the number specified.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">
              <p><code>LOG(<var>MyNumber</var>)</code>, where
                <var>MyNumber</var> is a variable of the data type Number with the
                assigned value of <code>100</code>.
              </p>
              <p style="margin-bottom:0;">The function returns <code>2</code>. This means that 10
                must be raised to the power of 2 to get 100.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>LN</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the natural logarithm or the power that the constant e (2.718281828)
              must be raised to for returning the specified number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">
              <p><code>LN(<var>MyNumber</var>)</code>, where
                <var>MyNumber</var> is a variable of the data type Number with the
                assigned value of <code>25</code>.
              </p>
              <p style="margin-bottom:0;">The function returns <code>3.22</code>. This means that
                e, which has the constant value of 2.718281828, raised to the power of 3.22
                returns 25.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>MAX</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the maximum value out of two values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>MAX(2,10)</code> returns <code>10</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>MIN</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the minimum value out of two values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>MIN(2,10)</code> returns <code>2</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>POWER</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the result of the first number raised to the power of the second
              number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>POWER(2, 3)</code> returns 8 (2 x 2 x 2).</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>SQRT</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Calculates the square root of a value.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>SQRT(12 * 3)</code> returns <code>6</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>SUM</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns the sum of two values.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>SUM(1,2)</code> returns <code>3</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>MOD</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Returns a remainder after a number is divided by a specified divisor.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 "><code>MOD(4, 3)</code> returns <code>1</code></td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>ROUND</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Rounds the specified number or expression.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">
              <p>ROUND(3.1415, 2) returns 3.14</p>
              <p style="margin-bottom:0;">ROUND(3.1415 * 3, 0) returns
                9.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>UP</code>(Use with ROUND)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Use with ROUND to specify that the rounding result is rounded up (away from
              zero).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">ROUND(2.572, 2, "UP") returns 2.58.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>DOWN</code>(Use with ROUND)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Use with ROUND to specify that the rounding result is rounded down (towards
              zero).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">ROUND(2.572, 2, "DOWN") returns 2.57.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>HALF_UP</code>(Use with ROUND)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">Use with ROUND to specify that therounding result is rounded towards the
              nearest neighbor (up or down) unless the neighbors are equidistant, in which case it
              rounds up.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">ROUND(2.575, 2, "HALF_UP") returns 2.58.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>HALF_DOWN</code>(Use with ROUND)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">
              <p style="margin-bottom:0;">Use with ROUND to specify that the rounding result is rounded rounded towards the
                nearest neighbor (up or down) unless the neighbors are equidistant, in which case
                it rounds down.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">ROUND(2.575, 2, "HALF_DOWN") returns 2.57.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1200 "><code>HALF_EVEN</code>(Use with ROUND)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1203 ">
              <p>Use with ROUND to specify that the rounding result is rounded rounded towards the
                nearest neighbor (up or down) unless the neighbors are equidistant, in which case
                it rounds to the nearest even neighbor. </p>
              <p style="margin-bottom:0;">Behaves as for ROUND HALF_UP if the digit to the left of the discarded fraction
                is odd; behaves as for ROUND HALF_DOWN if it is even.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1206 ">ROUND(2.57, 1, "HALF_EVEN") returns 2.6, which is rounded up to the nearest
              even one-decimal place.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="String">
        <caption>String</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1578">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1581">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5924e1584">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>CONTAIN</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">
              <p>True if the list of strings in the first parameter contains the string in the
                second parameter.</p>
              <p style="margin-bottom:0;">Separate the strings in the list of strings in the first
                parameter with semicolons (;).</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 ">
              <p><code>CONTAIN ("Business;Rules;Set", "Rules")</code>
                returns <code>true</code>.</p>
              <p style="margin-bottom:0;"><code>CONTAIN ("Business;Rules;Set", "Rule")</code> returns <code>false</code>.</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>REVERSE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns the characters of the string in reverse order.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>REVERSE(<var>MyString</var>)</code>,
              where <var>MyString</var> is a variable of the data type Text. <code>REVERSE(“Salesforce”)</code>returns “ecrofselaS”.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>FIND</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns the position of a string in another string</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>FIND(<var>search_text</var>,<var>text</var>)</code>, where
              <var>search_text</var> and <var>text</var> are variables of data
              type Text. <code>FIND(”@”,“admin@salesforce.com)</code>
              returns 6.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>LEFT</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns the specified number of characters from the beginning of a text
              string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>LEFT(<var>MyString</var>,<var>MyPos</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text and
              <var>MyPos</var> is a variable of the data type Number.<code>LEFT("www.salesforce.com",3)</code>returns “www”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>MID</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns the specified number of characters from the starting position of a text
              string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>MID(<var>MyString</var>,<var>NumOfChar</var>,<var>StartingPos</var>)</code>,
              where <var>MyString</var> is a variable of the data type Text,
              <var>NumOfChar</var> and <var>StartingPos</var> are variables of
              the data type Number.<code>MID("www.salesforce.com",10,5)</code>returns “salesforce”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>RIGHT</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns the specified number of characters from the end of a text
              string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>RIGHT(<var>MyString</var>,<var>MyPos</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text and
              <var>MyPos</var> is a variable of the data type Number.<code>RIGHT("www.salesforce.com",3)</code>returns “com”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>LEN</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns number of characters in the string</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>LEN(<var>MyString</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text. <code>LEN("salesforce”)</code>returns 10.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>INITCAP</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Returns string with initial caps - the first character of each word in upper
              case and the rest of the string in lowercase.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>INITCAP(<var>MyString</var>)</code>,
              where <var>MyString</var> is a variable of the data type Text . <code>INITCAP(“expression set”)</code>returns “Expression
              Set”.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>LOWER</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Converts all the characters in the string in lowercase.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>LOWER(<var>MyString</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text . <code>LOWER(“Expression Set”)</code>returns “expression
              set”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>UPPER</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Converts all letters in the specified text string to uppercase.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>UPPER(<var>MyString</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text . <code>UPPER(“expression set”)</code>returns “EXPRESSION
              SET”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>SUBSTITUTE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Substitutes old text with new text in a text string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>SUBSTITUTE(<var>MyString</var>,<var>OldText</var>,<var>NewText</var>)</code>,
              where <var>MyString</var>, <var>OldText</var>, and
              <var>NewText</var> are variables of the data type Text . <code>SUBSTITUTE(“xyz@salesforce.com”,“xyz”,“itadmin”)</code>returns
              “itadmin@salesforce.com”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>TEXT</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Converts a percent, number, date, date/time, or currency type field into text
              anywhere formulas are used.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>TEXT(<var>MyValue</var>)</code>. <code>TEXT(Revenue)</code>where <var>Revenue</var> is
              $20000 returns “20000”.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>TRIM</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Removes the spaces and tabs from the beginning and end of a text
              string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>TRIM(<var>MyString</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text . <code>TRIM(“&nbsp; Expression Set&nbsp; ”)</code>returns “Expression
              Set”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>VALUE</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Converts a text string to a number.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>VALUE(<var>MyString</var>)</code>, where
              <var>MyString</var> is a variable of the data type Text . <code>VALUE(“10”)</code>returns the number 10.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>BEGINS</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Determines if text begins with specific characters and returns TRUE if it does.
              Returns FALSE if it doesn't.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>BEGINS(<var>MyString</var>,<var>CompareText</var>)</code>,
              where <var>MyString</var>, and <var>CompareText</var> are variables
              of the data type Text . <code>BEGINS(““Expression
                  Set”,“Express”)</code>returns TRUE.</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>LPAD</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Inserts characters that you specify to the left-side of a text string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>LPAD(<var>MyString</var>,<var>PadLength</var>,<var>PadString</var>)</code>,
              where <var>MyString</var>, and <var>PadString</var> are variables of
              the data type Text . <var>PadLength</var> is a variable of data type Number.
              <code>LPAD('my_company.com', 15,'z')</code>returns
              “zmycompany.com”.
            </td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1578 "><code>RPAD</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1581 ">Inserts characters that you specify to the right-side of a text string.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5924e1584 "><code>RPAD(<var>MyString</var>,<var>PadLength</var>,<var>PadString</var>)</code>,
              where <var>MyString</var>, and <var>PadString</var> are variables of
              the data type Text . <var>PadLength</var> is a variable of data type Number.
              <code>RPAD('my_company.com',15,'z')</code>returns
              “mycompany.comz”.
            </td>

          </tr>
        </tbody>
      </table>