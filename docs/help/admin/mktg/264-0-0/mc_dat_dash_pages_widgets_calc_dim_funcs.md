---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d0af6ef896bac04e00c45777971a305ac39e048f4cb5471bb490e74cd7c1cb4
title: Calculated Dimension Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_widgets_calc_dim_funcs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_calc_dim_funcs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 673a646872a6fd3b288226def45edb74716e2425e4ff5f25d22b4447939cc984
description: You can use Functions when creating calculated dimensions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Calculated Dimension Functions

You can use Functions when creating calculated dimensions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

The functions are divided into these categories:

- Number Functions
- Text Functions
- Date Functions
- Aggregation Functions
- Logical Functions
- Type Conversion
- Content Functions

The following tables summarize the available functions for calculated dimensions.

Number Functions   
| Function Name | Syntax | Description |
| --- | --- | --- |
| ABS | ABS(number) | Returns the absolute value of a number. |
| CEILING | CEILING(number, significance) | Rounds the number up, away from zero, to the nearest multiple significance. |
| FLOOR | FLOOR(number, significance) | Rounds the number down towards zero, to the nearest multiple significance. |
| RAND | RAND() | Gets a random number between 0 and 1. |
| ROUND | ROUND(number) | Rounds a number to the nearest integer. |
| ROUND | ROUND(number, num\_digits) | Rounds a number to a specified number of digits. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Text Functions">
      <caption>Text Functions</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e195">Function Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e198">Syntax</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e201">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">CHAR</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">CHAR(number)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns a character specified by a number.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">COALESCE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">COALESCE([value1, value2,...])</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the first value from the list that isn’t empty.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">CODE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">CODE(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns a numeric code for the first character in a text string.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">COUNT_CHAR</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">COUNT_CHAR(text, charToCount)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">
            <p style="margin-bottom:0;">Counts how many times a specific character appears in a text.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">EXTRACT</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">EXTRACT(text, delimiter, position)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Extracts from the given text the substring, at the given position, after splitting by
            the given delimiter. For example, EXTRACT(‘a,b,c’,’_’,1) returns ‘b’.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">FIND</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">FIND(findText, withinText)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the starting position of findText withinText. Returns -1 if withinText doesn’t
            contain findText.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">FUZZYMATCH</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">FUZZYMATCH(valueToMatch, array, threshold)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Searches for a string in an array of values that potentially match using
            duplicate-detection algorithms that calculate the similarity of two streams of data. Returns
            the matched string from the array if there’s a match or, if no matches are found, returns an
            empty string. For example, FUZZYMATCH("ABC Company",{"ABC Company Inc","Apple Inc","IBM
            Company"},0.8) returns "ABC Company Inc". The threshold parameter must be a value between 0
            and 1. A threshold of 1 means an exact match.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">GET_EXCHANGE_RATE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">GET_EXCHANGE_RATE(date, fromISO, toISO)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">
            <p>Get the exchange rate for the given currencies and date. </p>
            <p>The ‘date’ variable in the formula can be a mapped date field or a date function</p>
            <p>For example: </p>
            <ul>
              <li>
                <p>GET_EXCHANGE_RATE([Day], 'USD', 'GBP')</p>
              </li>

            </ul>
            <p>where [Day] is a mapped date field</p>
            <ul>
              <li>
                <p>GET_EXCHANGE_RATE(DATE('2015','8','17'),'USD','GBP')</p>
              </li>

            </ul>
            <p>where DATE('YYYY','MM','DD') is a date function.</p>
            <ul>
              <li>
                <p>GET_EXCHANGE_RATE(YESTERDAY(),'USD','GBP')</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">where YESTERDAY() is a date function.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">INDEXOF</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">INDEXOF(array, findText)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">
            <p>Searches the array for the specified item, and returns its position.</p>
            <p>Returns -1 if the item isn’t found.</p>
            <p>If the item is present more than once, the INDEXOF function returns the position of the
              first occurrence.</p>
            <p>For example, INDEXOF(csv['row'], 'Campaign ID') == 0 returns true if 'Campaign ID' was
              found in the first cell.</p>
            <p style="margin-bottom:0;">Note: The first item has position 0, the second item has position 1, and so on.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">ISEMPTY</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">ISEMPTY(value)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns if the value is empty or not.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">LEFT</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">LEFT(text, numOfChars)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the requested number of characters from the left.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">LEN</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">LEN(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the number of characters in the given text</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">LOWER</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">LOWER(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Converts all upper-case letters in a string to lower-case letters.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">MATCH</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">MATCH(valueToMatch, array)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Searches for a specified item in an array of values, and then returns a boolean result.
            For example, MATCH(1,{1,2,3}) returns true because the value '1' exists in the array.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">PROPER</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">PROPER(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Capitalizes the first letter in a text string and any other letters in text that follow
            any character other than a letter. Converts all other letters to lowercase letters.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">REPLACE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">REPLACE(SourceStr, pattern, targetStr)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Replaces every match of a pattern (a regex expression) in sourceStr to targetStr. For
            example, REPLACE('All-The-Best', '-', ' ') returns 'All The Best'. In another example,
            REPLACE('Let It Be','\\s','-') returns 'Let-It-Be'.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">RIGHT</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">RIGHT(text, numOfChars)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the requested number of characters from the right.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">SELECT</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">SELECT(sourceStr, pattern)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Selects the first match of the pattern (a regex expression) in the sourceStr. For
            example, SELECT('Hello B wow E Goodbye', 'B(.*?)E') returns 'B wow E'.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">SEMTIMEN</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">SENTIMEN(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Extracts a positive, neutral, or negative sentiment from the given text.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">SPLIT</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">SPLIT(text, delimiter)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Splits a text string into an array by using a delimiter character. It returns a
            zero-based, one-dimensional array holding the parts of the original text string. For example,
            SPLIT('a,b,c', ',') returns an array with three items.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">SUBSTITUTE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">SUBSTITUTE(text,oldText,newText)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Substitutes newText for oldText in a text string. Use SUBSTITUTE when you want to
            replace specific text in a text string.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">SUBSTRING</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">SUBSTRING(text,beginIndex,endIndex)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the substring of the text beginning at beginIndex (inclusive) and ending at
            endIndex (exclusive).</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">TRIM</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">TRIM(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Removes all spaces from the text except for single spaces between words.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">UPPER</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">UPPER(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Converts all lowercase letters in a text string to uppercase.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">URL_DECODE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">URL_DECODE(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Decodes an application/x-www-form-urlencoded string using a UTF-8 encoding
            scheme.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">URL_ENCODE</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">URL_ENCODE(text)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Translates a text into an application/x-www-form-urlencoded format using a UTF-8
            encoding scheme.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e195 ">VALUE_FROM_JSON</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e198 ">VALUE_FROM_JSON(JSON string, key)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e201 ">Returns the value for a given key in a JSON string. If the key doesn’t exist or the
            JSON is empty, an empty string is returned.</td>

        </tr>
      </tbody>
    </table>

Date Functions   
| Function Name | Syntax | Description |
| --- | --- | --- |
| DATE | DATE(year, month) | Returns the first day of the given month in the given year. |
| DATE | DATE(year, month, day) | Returns the date representing the given arguments. |
| DATEADD | DATEADD(interval, number, date) | Returns the date after a specific time or date interval was added. The interval must be one of 'yyyy' (year), 'q' (quarter), 'm' (month), 'd' (day), 'ww' (week), 'h' (hour), 'n' (minute), or 's' (second). |
| DATEDIFF | DATEDIFF(interval,startDate,endDate | Returns the number of time units specified by the interval between the startDate and the endDate. The startDate and endDate arguments must be date objects or date strings in standard form. The interval must be one of 'yyyy' (year), 'q' (quarter), 'm' (month), 'd' (day), 'ww' (week), 'h' (hour), 'n' (minute), or 's' (second). |
| DAYPRECISION | DAYPRECISION(date) | Returns the given date with day precision, meaning the hours, minutes, and seconds fields are all set to 0. For example, the date '12-Jun-2012 16:34' is converted to '12-Jun-2012 00:00'. |
| DAYSBETWEEN | DAYSBETWEEN(startDate, endDate) | Returns the number of days between the given startDate and endDate. The arguments must be date objects or date strings in standard form. |
| DAYSINMONTH | DAYSINMONTH(date) | Returns the number of days in a specified month. |
| NETWORKDAYS | NETWORKDAYS(startDate, endDate) | Returns the number of workdays between two dates, excluding weekends. The arguments must be date objects or date strings in standard form. |
| NOW | NOW() | Returns the current system date and time. |
| SETHOUR | SETHOUR(date, hour) | Returns the given date set with the given hours, with the hours being a numeric value from 0 through 23. |
| TODAY | TODAY() | Returns the current system date. |
| TOSECONDS | TOSECONDS(duration) | Returns the number of seconds represented by the given duration string, with the format HH:mm:ss/HH:mm:ss.SSS. |
| YESTERDAY | YESTERDAY() | Returns yesterday’s system date. |

Aggregation Functions   
| Function Name | Syntax | Description |
| --- | --- | --- |
| GROUPCONCAT | GROUPCONCAT(groupedDimension, keyDimension, separator) | Concatenates the values of groupedDimension by keyDimension, with the separator string between each two grouped values. This process is done uniquely, that is, the same value repeated isn’t concatenated twice. For example, GROUPCONCAT({Media Buy Name}, {Campaign Name}, ',') results in all media buy names concatenated (with no repetitions) for each campaign. |

Logical Functions   
| Function Name | Syntax | Description |
| --- | --- | --- |
| AND | AND(condition1, condition2) | Logical AND, checks to see that both conditions are true. |
| IF | IF(condition,resultifTrue,resultifFalse) | Returns the second argument if the first argument is true, and the third argument if otherwise. |
| IFERROR | IFERROR(someExpression, number) | Returns the someExpression if it’s a valid number, otherwise returns a number. |
| NOT | NOT(condition) | Logical NOT, reverses the logic of its argument, true becomes false and vice versa. |
| OR | OR(condition) | Logical OR, checks to see if either one of the conditions is true. |

Type Conversion Functions   
| Function Name | Syntax | Description |
| --- | --- | --- |
| COMPRESS | COMPRESS(value1) | Compresses a string using gzip, and returns it in base64. |
| DECODE\_BASE64 | DECODE\_BASE64(value1) | Decodes a string from base64. |
| DOUBLE | DOUBLE(value1) | Converts a string to a double. |
| ENCODE\_BASE64 | ENCODE\_BASE64(value1) | Encodes a string to base64. |
| FORMATDATE | FORMATDATE(date, pattern) | Returns the string representation of the given date according to the supplied pattern. For example, 'yyyy-MM-dd' --> 2014-02-25, 'dd MMM-yyyy' --> 25 Feb-2014, etc. |
| FORMATDATE\_DEFAULT | FORMATDATE\_DEFAULT(date) | Returns the default (yyyy-MM-dd HH:mm:ss.S) Intelligence Reports string representation of the given date. |
| MD5 | MD5(stringToHash) | Returns an MD5 hash of the given string. |
| NUMBER | NUMBER(value1) | Converts a string to a number |
| PARSEDATE | PARSEDATE(dateString, pattern) | Returns the date object specified by the given dateString using the given pattern. For example, '2014-02-25' ---> 'yyyy-MM-dd', '25 Feb-2014' ---> 'dd MMM-yyyy', etc. |
| SHA256 | SHA256(stringToHash) | Returns a SHA256 hash of the given string. |
| STRIP\_HTML | STRIP\_HTML(value1) | Strips HTML from a string. |
| UNCOMPRESS | UNCOMPRESS(value1) | Uncompresses a base64 string using gzip. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Context Functions">
      <caption>Context Functions</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e1128">Function Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e1131">Syntax</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28255e1134">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">CONTEXT_DIMENSION_CONTAINS</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">CONTEXT_DIMENSIONS_CONTAIN(dimension)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">
            <p style="margin-bottom:0;">Returns a 'true' value if the given dimension is included in the query.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">CONTEXT_DIMENSION_EQUALS</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">CONTEXT_DIMENSIONS_EQUALS(dimension)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns a 'true' value if the given dimensions are exactly the context dimensions.
            Enter all the relevant dimensions, but the order of appearance isn’t important.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">FilterEndDate</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">FilterEndDate()</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns the end date of the query filter.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">FilterStartDate</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">FilterStartDate()</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns the start date of the query filter.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">GET_ENV</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">GET_ENV(variableName)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns the value for the given environment variable. Possible values for variableName
            are: WORKSPACE_ID</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">QUERY_DIMENSIONS_CONTAIN</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">QUERY_DIMENSIONS_CONTAIN(dimension)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns a 'true' value if the given dimension is one of the query dimensions.</td>

        </tr>
        <tr class="">
          <td data-label="Function Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1128 ">QUERY_DIMENSIONS_EQUAL</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1131 ">QUERY_DIMENSIONS_EQUAL([dimensions])</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e1134 ">Returns a 'true' value if the given dimensions are exactly the query dimensions. Enter
            all the relevant dimensions, but the order of appearance isn’t important.</td>

        </tr>
      </tbody>
    </table>