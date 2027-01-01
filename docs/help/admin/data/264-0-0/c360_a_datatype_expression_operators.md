---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de29a1186256970f21b4836bf1e1bb8423110d68adb5ef7cc74dc1ac753bc679
title: Segmentation Operators in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_datatype_expression_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_datatype_expression_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae7e92fdce15396af488cd5cdb39c227ca3bdf91a0bfc1aa6fcce71f2a311a5c
description: For each attribute dragged to the segment canvas from the attribute library, select an operator to modify it and limit records that are selected. The operators that are available depend on the data type of the attribute.
products:
  - Data 360
release: "264"
---
# Segmentation Operators in Data 360

For each attribute dragged to the segment canvas from the attribute library, select an operator to modify it and limit records that are selected. The operators that are available depend on the data type of the attribute.

## Date

Date operators use your Salesforce org time zone.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18623e49">Date Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18623e52">Data Returned</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Anniversary Of</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where the day and month match today's
              date and month.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Not Anniversary Of</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where the day and month don’t match
              today's date and month.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Today</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs between 00:00:00 AM
              and 23:59:59 PM on today's date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Yesterday</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurred between 00:00:00
              AM and 23:59:59 PM on yesterday's date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Tomorrow</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs between 00:00:00 AM
              and 23:59:59 PM on tomorrow's date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Between</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurred between 00:00:00
              AM on the first date specified and 23:59:59 PM on the last date specified.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is This Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs in the current
              calendar month.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Next Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs in the next
              calendar month.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Last Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurred in the last
              calendar month.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is On</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs on a specified
              date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is Before</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs before a specified
              date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Is After</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs after a specified
              date.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Last Year</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurred in the previous
              calendar year.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">This Year</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs in the current
              calendar year.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Next Year</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs in the next
              calendar year.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Last Number Of Days</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p>Finds audience members for attributes where an event occurs in the last number of
                days until the current day and time.</p>
              <p style="margin-bottom:0;">For example, a value of 2 returns events that occurred between February 5, 2020
                at 00:00:00 AM and February 7, 2020 at 06:00:00 AM for a segment recounted on
                February 7, 2020 at 06:00:00 AM. The filter finds all events for February 5,
                February 6, and until the second that the segment population is recounted on
                February 7.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Greater Than Last Number Of Days</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p>Finds audience members for an attribute where an event occurs before the number
                of days specified until the beginning of the current day.</p>
              <p style="margin-bottom:0;">For example, a value of 7 finds all events that occurred before February 1, 2020
                at 00:00:00 AM for a segment recounted at any time on February 8, 2020.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Next Number Of Days</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p>Finds audience members for an attribute where an event occurs from the current
                day and time until the end of the next number of days.</p>
              <p style="margin-bottom:0;">For example, a value of 2 returns events that occurred between February 5, 2020
                at 06:00:00 AM and February 7, 2020 at 11:59:59 PM for a segment recounted on
                February 5, 2020 at 06:00:00 AM. The filter finds all events for February 6,
                February 7, and starting from the second that the segment population is recounted
                on February 5.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Last Number Of Months</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p>Finds audience members for an attribute where an event occurs in the last number
                of full months.</p>
              <p style="margin-bottom:0;">For example, a value of 2 for a segment recounted on March 15, 2020 at 06:00:00
                AM returns all events that occurred between January 2020 and February 2020.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Next Number Of Months</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p>Finds audience members for an attribute where an event occurs in the next number
                of full months.</p>
              <p style="margin-bottom:0;">For example, a value of 2 for a segment recounted on March 15, 2020 at 06:00:00
                AM returns all events from April 2020 and May 2020.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Last Number of Years</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">
              <p style="margin-bottom:0;">Finds audience members for an attribute where an event occurs in a calendar
                year. Enter the number of years to go back to and search for segments for that
                particular year. This date operator applies only to Calculated Insights.</p>
              <p style="margin-bottom:0;">For
                example, a value of 5 for a segment recounted in 2025 returns all events that
                occurred between January 2020 and December 2020.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Day Of Week</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs on the day of the
              week specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Day Of Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs on the day of the
              month specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Not Day Of Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event didn’t occur on the day of
              the month specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Month Of The Year</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs in the month of the
              year specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Not Month Of The Year</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event didn’t occur in the month
              of the year specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Before Day Of Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs before the day of
              the month specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">After Day Of Month</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where an event occurs after the day of
              the month specified in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Has Value</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where the value is not
              <kbd>Null</kbd>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Date Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e49 ">Has No Value</td>

            <td data-label="Data Returned" class="slds-cell-wrap" style="vertical-align:top;" headers="d18623e52 ">Finds audience members for attributes where the value is
              <kbd>Null</kbd>.
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For dynamic segments, parameterized values aren’t supported for these Date operators: DAY\_OF\_WEEK, DAY\_OF\_MONTH, NOT\_DAY\_OF\_MONTH, BEFORE\_DAY\_OF\_MONTH, AFTER\_DAY\_OF\_MONTH, NOT\_MONTH\_OF\_YEAR, and MONTH\_OF\_YEAR

## Numeric

The percent data type is included within numeric operators. All numeric operators apply to percent.

 
| Numeric Operator | Data Returned |
| --- | --- |
| Has Value | Finds audience members for attributes where the value is not Null or Empty. |
| Has No Value | Finds audience members for attributes where the value is Null or Empty. |
| Is Equal To | Finds audience members for attributes with a value equal to a specified value. |
| Is Not Equal To | If a record containing a field with a `Null` value is referenced in an Is Not Equal To segment filter, the record isn’t included in the segment population. To include the record, configure a filter in the segment to check if the field Has No Value. Then add the Has No Value and Is Not Equal To filters within an Or block. |
| Is Less Than | Finds audience members for attributes less than the value specified. |
| Is Less Than or Equal To | Finds audience members for attributes that are less than or equal to the value specified. |
| Is Greater Than | Finds audience members for attributes that are greater than the value specified. |
| Is Greater Than or Equal To | Finds audience members for attributes that are greater than or equal to the value specified. |
| Is Between | Finds audience members for attributes that are between a start and end data. |
| Is Not Between | Finds audience members for attributes that are outside of the range between a start and end date. |

## Text

URL, phone, and email are data types included within text operators. All text operators apply to these data types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Case sensitivity doesn't apply to the Has Value and Has No Value text operators. All other text operators are case-insensitive.

 
| Text Operator | Data Returned |
| --- | --- |
| Has Value | Finds audience members for attributes where the value is not Null or Empty. |
| Has No Value | Finds audience members for attributes where the value is Null or Empty. |
| Is Equal To | Finds audience members for attributes with a value equal to a specified value. |
| Is Not Equal To | If a record containing a field with a `Null` value is referenced in an Is Not Equal To segment filter, the record isn’t included in the segment population. To include the record, configure a filter in the segment to check if the field Has No Value. Then add the Has No Value and Is Not Equal To filters within an Or block. |
| Contains | Finds audience members for attributes that contain the value specified. This operator ignores null values. |
| Does Not Contain | Finds audience members for attributes that don't contain specified values. This operator ignores null values. |
| Matches | Finds audience members for attributes by using regular operator patterns to sift and match against data. For example, if your attribute contains TestSearch, then the operator matches any data that has the substring TestSearch in it, including TestSearch Results and TestingSearching. |
| Doesn’t Match | Finds audience members for attributes that don’t match a certain regular operator pattern. |
| Begins With | Finds audience members for attributes that begin with a specified value. |
| Exists As A Whole Word | Finds audience members for attributes if the provided parameter exists as a whole word in a statement. It checks whether the text exists as a word (group of chars delimited by word boundaries) in the target field. For example, hello exists as a whole word in hello world but not hel. |
| Is Not In | Finds audience members for attributes that don’t match a set of values. You can select up to 100 values for the Is Not In operator. You can enter comma-separated values such as Product1, Product2, Product3. If Value Suggestion is enabled, you can choose values from the dropdown list. |
| Is In | Finds audience members for attributes that match a set of values. For example, Gender Is In (F, Female). You can manually enter or paste up to 100 comma-separated values, such as Product1, Product2, Product3. If Value Suggestion is enabled, you can choose values from the dropdown list. You can also use the bulk import option to paste up to 10,000 comma-separated values. Value Suggestion isn’t available for the bulk import method. Segments can include only one `Is In` operator with up to 10,000 values. |

## Boolean

 
| Boolean Operator | Data Returned |
| --- | --- |
| Has Value | Finds audience members for attributes where the value is not Null or Empty. |
| Has No Value | Finds audience members for attributes where the value is Null or Empty. |
| Is True | Finds audience members for attributes where the value is not Null or Empty, and the value Is True. |
| Is False | Finds audience members for attributes where the value is not Null or Empty, and the value Is False. |