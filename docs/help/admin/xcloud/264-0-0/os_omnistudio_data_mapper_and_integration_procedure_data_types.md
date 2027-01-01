---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f2a80f2ea30c830e3b6faf323df586c977ebf361ec5175baf506ed3bfc539e6
title: Supported Data Mapper and Integration Procedure Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_data_mapper_and_integration_procedure_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3c897b468a425f2cad361a82aa8b3eff554d8b110fbc7ee59813d02165027e7
description: Understand data types to determine the kinds of values you can use with operators and pass to functions. Data types also define the kinds of values that functions can return. Topics related to data types include constants that have special meaning and error cases that you can encounter.
products:
  - Omnistudio
release: "264"
---
# Supported Data Mapper and Integration Procedure Data Types

Understand data types to determine the kinds of values you can use with operators and pass to functions. Data types also define the kinds of values that functions can return. Topics related to data types include constants that have special meaning and error cases that you can encounter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note These data types, constants, and error cases apply to formulas for Omnistudio Data Mappers and Integration Procedures. For information about data types for Omniscript formulas and aggregates, see [Create a Formula or Aggregate in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript_23115.htm&release=264.0.0&type=5 "Create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.").

- **[Omnistudio Data Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_data_types.htm&release=264.0.0&type=5)**  
    Omnistudio data types are used to indicate the kinds of values to be evaluated or manipulated by Data Mapper and Integration Procedure formulas. Data types exist for numbers, strings, dates and times, lists and arrays, and JSON objects.
- **[Omnistudio Constants](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_data_types.htm&release=264.0.0&type=5)**  
    Omnistudio constants are keywords that have specific values. They are reserved words that you can use only to indicate the values they represent in Data Mapper and Integration Procedure formulas.
- **[Omnistudio Error Cases](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_data_types.htm&release=264.0.0&type=5)**  
    Omnistudio functions and operators return errors when they can't perform a requested operation in a Data Mapper or Integration Procedure formula. Error cases can occur for missing or invalid parameters, or for values or expressions that cannot be evaluated in the context in which they're used. Error cases can also occur for invalid operators or functions.

## Omnistudio Data Types

Omnistudio data types are used to indicate the kinds of values to be evaluated or manipulated by Data Mapper and Integration Procedure formulas. Data types exist for numbers, strings, dates and times, lists and arrays, and JSON objects.

The Omnistudio engine is loosely typed. The engine performs type coercion when the resulting data type is clear. For example, if you concatenate a string and a number, the engine converts the number to a string. These formulas return `"abc 123"`.

- `CONCAT("abc", ' ', 123)`
- `"abc" + ' ' + 123`

However, you can't use other mathematical operators with a combination of alphabetic and numeric operands. These formulas return the error response `{}`.

- `"abc" - 123`
- `"abc" * 123`
- `"abc" / 123`

Some data types encapsulate subtypes. The documentation refers to the subtypes for clarity when describing parameters and return values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:11.11111111111111%">
              <col style="width:33.33333333333333%">
              <col style="width:55.55555555555556%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e172">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e178">
                  <p style="margin-bottom:0;">Examples</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e184">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">Boolean</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p><code>true</code></p>
                  <p style="margin-bottom:0;"><code>false</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p style="margin-bottom:0;">True and false values for use in logical expressions. For more information about Boolean values,
                    see <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_data_types.htm&amp;release=264.0.0&amp;type=5" title="Understand data types to determine the kinds of values you can use with operators and pass to functions. Data types also define the kinds of values that functions can return. Topics related to data types include constants that have special meaning and error cases that you can encounter.">Supported Data Mapper and Integration Procedure Data Types</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">Number</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p>1</p>
                  <p>1.50</p>
                  <p>-1</p>
                  <p style="margin-bottom:0;">-1.50</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>Numeric values for use in mathematical operations. Some values are of a specific subtype.</p>
                  <ul>
                    <li>
                      <p>Integers represent whole numbers, for example, <code>1</code> and <code>10000</code>.</p>
                    </li>

                    <li>
                      <p>Floats represent decimal values with limited size and precision, for example, <code>12345.67</code>
                        and <code>3.141592</code></p>
                    </li>

                    <li>
                      <p>Doubles represent decimal values with twice the size and precision of floats, for example,
                        <code>1234567890.1234</code> and <code>3.14159265358979</code>.
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">Datetime</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p><code>"2002-02-15 16:35:30"</code></p>
                  <p><code>"02/15/2002 16:35:30"</code></p>
                  <p><code>"2002-02-15T16:35:30-0500"</code></p>
                  <p><code>"2/15/2002T16:35:30-0500"</code></p>
                  <p><code>"2002-02-15T16:00:00 -0800"</code></p>
                  <p><code>"02/15/2002T16:00:00 -0800"</code></p>
                  <p><code>"2002-02-15T00:00:00.000Z"</code></p>
                  <p style="margin-bottom:0;"><code>"2/15/2002T00:00:00.000Z"</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>Date and time values for use in temporal operations. Some values have a specific subtype.</p>
                  <ul>
                    <li>
                      <p>Dates include only the date value from a datetime, for example, <code>2002-02-01</code>
                        (<code>YYYY-MM-DD</code> format) and <code>02/01/2000</code> (<code>MM/DD/YYYY</code>
                        format).</p>
                    </li>

                    <li>
                      <p>Times include only the time value from a date time, for example, <code>16:35:30</code>,
                        <code>16:35:30:500</code>, <code>T16:35:00</code>, and <code>T16:35:00:500</code>.
                      </p>
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">In all cases, you can specify input as a full date and time that conforms to the
                    <a href="https://day.js.org/docs/en/display/format" target="_blank">Day.js
                      format</a>. Functions extract only the data they need from the format. Date and time
                    values, like strings, must be enclosed in single or double quotes.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">String</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p>"abc, DEF: 123."</p>
                  <p style="margin-bottom:0;">'abc, DEF: 123.'</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>Text values that represent sequences of characters, words, numbers, or dates. Strings are
                    sorted in lexicopgraphical order by comparing the values of their individual characters. You
                    must enclose strings in single or double quotes. You can nest single and double quotes so long
                    as the pairs of nested quotes match, for example, "a 'b' c".</p>
                  <p style="margin-bottom:0;">Comparisons with operators and most functions are case-insensitive. Comparisons with string
                    functions are case-sensitive.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">List</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p><code>1, 2, 3</code></p>
                  <p><code>"a", "b", "c"</code></p>
                  <p><code>(1, 2, 3)</code></p>
                  <p style="margin-bottom:0;"><code>("a", "b", "c")</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>A comma-separated series of values often enclosed in <code>()</code> (parentheses).
                    The values of a list can have any data type and can include nested lists. Lists are
                    anonymous (unnamed).</p>
                  <ul>
                    <li>
                      <p>A lists of integers: <code>1, 2, 3</code> or <code>(1, 2, 3)</code></p>
                    </li>

                    <li>
                      <p>A lists of strings: <code>"a", "b", "c"</code> or <code>("a", "b", "c")</code></p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">Array</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p><code>[ 1, 2, 3 ]</code></p>
                  <p><code>[ "a", "b", "c" ]</code></p>
                  <div>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[
  { "Item": 1 },
  { "Item": 2 }
]</code></pre>
                  </div>
                  <div>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "ItemList": [
    { "Item": 1 },
    { "Item": 2 }
  ]
}</code></pre>
                  </div>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>A comma-separated series of values enclosed in <code>[]</code> (square brackets).
                    The values of an array can have any data type and can include nested arrays. Arrays
                    can be named or anonymous (unnamed). An anonymous array is referred to as a JSON list.</p>
                  <ul>
                    <li>
                      <p>An anonymous array (JSON list) of strings: <code>[ "a", "b", "c" ]</code></p>
                    </li>

                    <li>
                      <p>A named array of integers: <code>"IntegerList": [ 1, 2, 3 ]</code></p>
                    </li>

                    <li>
                      <p>An anonymous array (JSON list) of JSON objects:</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[ 
  { "Item": 1 },
  { "Item": 2 }
]</code></pre>
                    </li>

                    <li>
                      <p>A named array of JSON objects:</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "ItemList": [ 
    { "Item": 1 },
    { "Item": 2 }
  ]
}</code></pre>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e172 ">
                  <p style="margin-bottom:0;">JSON object</p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e178 ">
                  <p><code>{ "Name": "Mike Smith" }</code></p>
                  <div>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"Contact": {
  "FirstName": "Mike",
  "LastName": "Smith"
}</code></pre>
                  </div>
                  <div>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"Cases": [
  {
    "Case1": {
      "CreatedDate": "...",
      "LastUpdate": "..."
    }
  },
  {
    "Case2": {
      ...
    }
  }
]</code></pre>
                  </div>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e184 ">
                  <p>A logical structure that encapsulates information in the form of one or more key-value pairs.
                    Objects can be nested and they can be grouped into arrays. Objects and key-value pairs can be
                    referred to as JSON nodes. A JSON string is a serialized form of a JSON object.</p>
                  <ul>
                    <li>
                      <p>A simple JSON object that contains two key-value pairs, both of which contain strings.</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"Contact": {
  "FirstName": "Mike",
  "LastName": "Smith" 
}</code></pre>
                    </li>

                  </ul>
                  <ul>
                    <li>
                      <p>A named JSON array that contains an object which itself contains an array of objects. Each
                        object in the nested array is named and contains two key-value pairs, both of which represent
                        datetime strings.</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"Account": [
  {
    "Cases": [
      {
        "Case1": {
          "CreatedDate": "2/1/2024T16:35:30 GMT -0500 (EDT)",
          "LastUpdate": "2/8/2024T09:15:00 GMT -0500 (EDT)"
        }
      },
      {
        "Case2": {
          "CreatedDate": "2/2/2024T11:05:05 GMT -0500 (EDT)",
          "LastUpdate": "2/3/2024T15:50:57 GMT -0500 (EDT)"
        }
      }
    ]
  }
]</code></pre>
                    </li>

                  </ul>
                  <p>You can refer to a JSON object by name or by a path of objects and keys. In both cases,
                    you can use a merge field to refer to the object. These values refer to the <code>Contact</code>
                    object and its <code>FirstName</code> field.</p>
                  <ul>
                    <li>
                      <p><code>Contact</code> and <code>%Contact%</code> refer to the entire object.</p>
                    </li>

                    <li>
                      <p><code>Contact:FirstName</code> and <code>%Contact:FirstName%</code> refer to the
                        value of the <code>FirstName</code> key for the object.</p>
                    </li>

                  </ul>
                  <p>These values refer to the <code>Account</code> object and its fields.</p>
                  <ul>
                    <li>
                      <p><code>Account:Cases</code> and <code>%Account:Cases%</code> refer to the
                        <code>Cases</code> array.
                      </p>
                    </li>

                    <li>
                      <p><code>Account:Cases:Case1</code> and <code>%Account:Cases:Case1%</code> refer to
                        the first object of the <code>Cases</code> array.</p>
                    </li>

                    <li>
                      <p><code>Account:Cases:Case1:CreatedDate</code> and <code>%Account:Cases:Case1:CreatedDate%</code>
                        refer to the value of the <code>CreatedDate</code> key of the first object of the
                        <code>Cases</code> array.
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Omnistudio Constants

Omnistudio constants are keywords that have specific values. They are reserved words that you can use only to indicate the values they represent in Data Mapper and Integration Procedure formulas.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:33.33333333333333%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e744">
                  <p style="margin-bottom:0;">Constant</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e750">
                  <p style="margin-bottom:0;">Examples</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e756">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e744 ">
                  <p><code>TRUE</code></p>
                  <p><code>True</code></p>
                  <p style="margin-bottom:0;"><code>true</code></p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e750 ">
                  <p>1 = 1</p>
                  <p>2 &gt; 1</p>
                  <p style="margin-bottom:0;">"abc" == "abc"</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e756 ">
                  <p>A Boolean constant that indicates a value or expression that is true. All of
                    the example expressions are true.</p>
                  <p>Other values are equivalent to true. Each of these <code>IF</code> functions
                    returns <code>"trueResult"</code>.</p>
                  <ul>
                    <li>
                      <p><code>IF((1), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF((1.5), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF(("abc"), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF(('abc'), "trueResult", "falseResult")</code></p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e744 ">
                  <p><code>FALSE</code></p>
                  <p><code>False</code></p>
                  <p style="margin-bottom:0;"><code>false</code></p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e750 ">
                  <p>2 = 1</p>
                  <p>2 &lt; 1</p>
                  <p style="margin-bottom:0;">"abc" == "def"</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e756 ">
                  <p style="margin-bottom:0;">A Boolean constant that indicates a value or expression that is false. All of
                    the example expressions are false.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Constant" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e744 ">
                  <p><code>NULL</code></p>
                  <p><code>Null</code></p>
                  <p style="margin-bottom:0;"><code>null</code></p>
                </td>

                <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e750 ">
                  <p><code>IF((NULL), "trueResult", "falseResult")</code></p>
                  <p><code>IF((Null), "trueResult", "falseResult")</code></p>
                  <p style="margin-bottom:0;"><code>IF((null), "trueResult", "falseResult")</code></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e756 ">
                  <p>A constant that indicates an undefined value. Null values resolve to false. All of
                    the example <code>IF</code> functions return <code>"falseResult"</code>. Many
                    operators and functions do not accept a null value.</p>
                  <p>Other values are equivalent to null. Each of these <code>IF</code> functions returns
                    <code>"falseResult"</code>. The final example shows that an unquoted string that does
                    not represent an object resolves to null, or false.
                  </p>
                  <ul>
                    <li>
                      <p><code>IF((), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF((0), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF(([]), "trueResult", "falseResult")</code></p>
                    </li>

                    <li>
                      <p><code>IF((string), "trueResult", "falseResult")</code></p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Some functions define constants specific to their use. For example, the `ROUND` function accepts an optional constant that indicates the direction in which to round the result: `CEILING`, `DOWN`, `FLOOR`, `HALF_DOWN`, `HALF_EVEN`, `HALF_UP`, and `UP`.

## Omnistudio Error Cases

Omnistudio functions and operators return errors when they can't perform a requested operation in a Data Mapper or Integration Procedure formula. Error cases can occur for missing or invalid parameters, or for values or expressions that cannot be evaluated in the context in which they're used. Error cases can also occur for invalid operators or functions.

- Functions and operators return `{}` (empty curly braces) when the values or parameters they expect are missing or are not of the correct type. They can also return `{}` when they can't evaluate a value or expression, or when they can't perform a requested operation.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:42.857142857142854%">
                  <col style="width:57.14285714285714%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e1045">
                      <p style="margin-bottom:0;">Error Case</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e1051">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p><code>IF(([""]), "trueResult", "falseResult")</code></p>
                      <p style="margin-bottom:0;"><code>IF(([%emptyField%]), "trueResult", "falseResult")</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p>First example: The <code>IF</code> function can't evaluate an array that contains an empty string.</p>
                      <p style="margin-bottom:0;">Second example: The value of <code>%emptyField%</code> is <code>""</code>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p><code>SQRT(-4)</code></p>
                      <p><code>3 / 0</code></p>
                      <p style="margin-bottom:0;"><code>IF((3 \ 3 == 1), "trueResult", "falseResult")</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p>First exmple: The <code>SQRT</code> function can't calculate the square root of a negative number.</p>
                      <p>Second example: The division operator can't divde by zero.</p>
                      <p style="margin-bottom:0;">Third example: The division operator is entered incorrectly.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p><code>AGE("01 Jan 2025")</code></p>
                      <p style="margin-bottom:0;"><code>HOUR("21:00:56 +0900")</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p>First example: The <code>AGE</code> function doesn't accept a date in the format shown.</p>
                      <p style="margin-bottom:0;">Second example: The <code>HOUR</code> function doesn't accept a time where the time zone is
                        separated by a space.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p style="margin-bottom:0;"><code>1.2 ~= 1.2</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p style="margin-bottom:0;">The <code>~=</code> operator accepts only strings, not numbers.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p><code>BASE64ENCODE(null)</code></p>
                      <p><code>CONCAT("")</code></p>
                      <p><code>TOSTRING(null)</code></p>
                      <p style="margin-bottom:0;"><code>TOSTRING("")</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p style="margin-bottom:0;">These string functions don't accept a null or empty value.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p><code>JOIN("The string.")</code></p>
                      <p><code>SPLIT("The string.")</code></p>
                      <p style="margin-bottom:0;"><code>SPLIT("numerator/denominator" "/)</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p>First and second examples: The <code>JOIN</code> and <code>SPLIT</code> functions
                        require an additional <var>token</var> parameter that specifies the character by which
                        a string is be split or with which strings are to be joined.</p>
                      <p style="margin-bottom:0;">Third example: The <var>token</var> parameter is present but malformed: it's missing
                        closing double quotes.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1045 ">
                      <p style="margin-bottom:0;"><code>QUERY("SELECT Name FROM Account WHERE BillingState ='PA'")</code></p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1051 ">
                      <p style="margin-bottom:0;">The <code>SELECT</code> clause of the <code>QUERY</code> function didn't find
                        any accounts whose billing state is <code>PA</code>.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
- Functions and operators return `error` messages for important problems they encounter. The most common error cases occur for nonexistent or mistyped function or operator names.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:42.857142857142854%">
                  <col style="width:57.14285714285714%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e1291">
                      <p style="margin-bottom:0;">Error Case</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111689e1297">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1291 ">
                      <div>
                        <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Sqrt(4)</code></pre>
                      </div>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1297 ">
                      <p><code>"error": "Formula expression is invalid: Sqrt is not a Function or Operator"</code></p>
                      <p style="margin-bottom:0;">The <code>Sqrt</code> function is not found. Function names must be entered in all upercase
                        letters.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1291 ">
                      <div>
                        <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF(NO(true), "trueResult", "falseResult")</code></pre>
                      </div>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1297 ">
                      <p><code>"error": "Formula expression is invalid: NO is not a Function or Operator"</code></p>
                      <p style="margin-bottom:0;">The <code>No</code> operator is not found. The name of the intended operator is <code>NOT</code>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1291 ">
                      <div>
                        <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DAYOFWEEK("2025-01-01")</code></pre>
                      </div>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1297 ">
                      <p><code>"error": "Formula expression is invalid: DAYOFWEEK is not a Function or Operator"</code></p>
                      <p style="margin-bottom:0;">The <code>DAYOFWEEK</code> function is an Omniscript function that's not available for
                        Data Mapper and Integration Procedure formulas.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Error Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1291 ">
                      <div>
                        <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF(%Amount% &gt; 0, "Positive", "Zero")
IF(%Result% == "Positive", "Pass", "Fail")</code></pre>
                      </div>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111689e1297 ">
                      <p><code>"error": "Formula expression is invalid: \nIF is not a Function or Operator"</code></p>
                      <p>A formula can include only a single operation. It can include nested functions and operators,
                        each of which can appear on a separate line, as can parameters and arguments. But a formula can't
                        include two independent operations. The formula editor doesn't support line continuation characters
                        (for example, <code>\</code>) or termination characters (for example, <code>;</code>) between
                        independent operations.</p>
                      <p>These formulas are valid because they contain linebreaks within a single operation.</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF(%Amount% &gt; 0,
  "Positive",
  "Zero")</code></pre>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>("abc"
==
"ABC")</code></pre>
                    </td>

                  </tr>
                </tbody>
              </table>