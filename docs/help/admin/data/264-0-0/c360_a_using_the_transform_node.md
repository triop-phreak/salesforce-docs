---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7ea0bb08ff8146dc3310ec65e72ec1e502c98d7883eb04fc1912f74fef58fb
title: Using the Transform Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_the_transform_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_transform_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a9c8f8238807214777b4665b7a3d27cc15711a507f099984a27dcae6d42fef4
description: Use a Transform node to manipulate data based on the transformations added to the node. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.
products:
  - Data 360
release: "264"
---
# Using the Transform Node

Use a Transform node to manipulate data based on the transformations added to the node. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Absolute Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Takes the value from the field and returns its absolute value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>CDP Hour</p>
            <p dir="ltr">CDP Day</p>
            <p dir="ltr">CDP Month</p>
            <p dir="ltr">CDP
              Quarter</p>
            <p style="margin-bottom:0;" dir="ltr">CDP Year</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Returns the a timestamp value truncated at the Year, Quarter, Month,
              Day, or Hour precision. </p>
            <p style="margin-bottom:0;">When using the CDP time functions, Metrics will be
              aggregated at different granularities. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_processing_calculated_insights.htm&amp;type=5&amp;language=en_US" target="_blank">Calculated Insights Processing and Retention
                Times</a> for more details. </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Current Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the current date at the start of the query evaluation. All current_date
            calls within the same query return the same value.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Date Addition</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Adds a number of days to the date value based on the integer value of the second
            function parameter. Returns the date that is the number of days after the start
            date.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Date Difference</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the number of days from start date to end date.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Date Subtraction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Subtracts a number of days from the date value based on the integer value of the
            second function parameter. Returns the date that is the number of days before the
            start date.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Date Truncation</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the timestamp expression truncated to the unit specified by the format
            model.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Day</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns day component of the string or timestamp.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Day of Week</p>
            <p dir="ltr">Day of Month</p>
            <p style="margin-bottom:0;" dir="ltr">Day of Year</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the day of the week, month, or year for a date or timestamp.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Hour</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the hour component of the string or timestamp.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Left Trim</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Removes leading spaces from strings.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lowercase</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the input as an all-lowercase string.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Mod</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the remainder of a number divided by another number.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Month</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the month component of the string or timestamp.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quarter</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the quarter component of the string or timestamp.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Random</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns a random number between 0 (inclusive) and 1 (exclusive).</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Regular Expression</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Defines a sequence of characters, used to search and locate specific sequences of
            characters that match a pattern.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Regular Expression Extract</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Creates dimension values by extracting them from a source dimension using Google
            RE2 regular expressions.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Regular Expression Replace</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Extends the functionality of the REPLACE function by letting you search a string
            for a regular expression pattern.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Null If</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Compares two expressions. If the values are equal, it returns NULL. If they are not
            equal, it returns the first expression.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Right Trim</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Removes trailing spaces from strings. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Round</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Rounds a number to the specified decimal place.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Substring</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns a portion of the string beginning at a specified position and having a
            specified length. Alternatively, get a slice of the byte array starting at a specified
            position and having a specified length.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Trim</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Removes leading and trailing spaces from strings.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">To Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Parses the date string expression with the format expression to a date. Returns
            null if the input isn’t valid.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">To Timestamp</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Parses the timestamp string expression with the format expression to a timestamp.
            Returns null if the input isn’t valid.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Uppercase</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the input as an all-uppercase string.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Year</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the year component of the string or timestamp.</td>

        </tr>
      </tbody>
    </table>