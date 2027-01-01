---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39992e5ea3c600e2c857584c4e9dd1562f9ed2176b5b2c129ae2147d02766cda
title: Date Format Syntax
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_date_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_date_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ddb5ee4b0c39c41d92a91658dd0491a683c73a2cefecb79b3781f339c12a733
description: When setting up date formats in TotalConnect, you may need to convert textual data to dates using formulas. The PARSEDATE function can be used for the conversion. The function receives text containing the date information, and an expression that specifies how to construct the date using the text.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Date Format Syntax

When setting up date formats in TotalConnect, you may need to convert textual data to dates using formulas. The PARSEDATE function can be used for the conversion. The function receives text containing the date information, and an expression that specifies how to construct the date using the text.

For example, using the expression dd/MM/yyyy along with the text 26/12/2022 would attribute the numbers to the day, month and year, in that order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note There are two different options YYYY/YY or yyyy/yy. YYYY is a weekly based calendar, while yyyy is the ordinary calendar year. It is recommended you use yyyy/yy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e46">Syntax</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e49">Meaning</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e52">Example value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e55">Example Expression</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">d or dd</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Day in the month</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/09/2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">EEE</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">The abbreviated name of the day of the week e.g. Tue</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">Tue 26/12/2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">EEE dd/MM/yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">EEEE</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">The full name of the day of the week e.g. Tuesday</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">Tuesday 26/12/2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">EEEE dd/MM/yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">DD</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Day in year, e.g. 45</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">45 2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">DDD yyyy (yields 14/02/22)</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">YYYY or yyyy</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Year e.g. 2017</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/09/2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">YY or yy</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">2 digit year e.g. 17</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/09/22</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">MM</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Number of month e.g. 10</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/09/2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">MMM</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">First three letters of month, e.g. oct</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13 Oct 2022</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd MMM yyyy</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">m or mm</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">minutes</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 17:34</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy HH:mm</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">s or ss</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">seconds</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">
            <p>13/10/2022</p>
            <p style="margin-bottom:0;">17:34:45</p>
          </td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy HH:mm:ss</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">S</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Millisecond</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 17:34:45.187</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy HH:mm:ss.SSS</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">aa</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">The AM/PM designator.</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 11PM</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy hhaa</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">h or hh</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">The hour, using a 12-hour clock.</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 11PM</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy hhaa</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">H or HH</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">The hour, using a 24-hour clock. </td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 17:34</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy HH:mm</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">z or zz or zzz</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Hours offset from GMT</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">13/10/2022 17:34 GMT-02:00</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">dd/MM/yyyy HH:mm z (yields 13/10/2022 19:34)</td>

        </tr>
        <tr class="">
          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e46 ">Apostrophes ('')</td>

          <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e49 ">Treats anything inside as letters</td>

          <td data-label="Example value" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e52 ">2022y10m13d</td>

          <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e55 ">yyyy'y'MM'm'dd'd'</td>

        </tr>
      </tbody>
    </table>

## Extracting Information From a Date Object

Use the FORMATDATE function to extract information from a date object. The function receives a date object and an expression the specifies how the string should look.

For example, using the expression MM yyyy along with 26/12/22 extracts and displays 12 2022.

Commonly used syntax in expressions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e342">Example Expression</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e345">Meaning</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82545e348">Result (using the date 2022/02/08 as an example)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">yyyy</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The year number</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">2022</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">yy</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The year number as two digits</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">22</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">MMM</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The month's short name</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">Feb</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">MMMM</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The month's full name</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">February</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">MM</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The month's number (two digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">02</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">M</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">The month's number (one or two digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">2</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">ww</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">
              <p>The number of weeks since the first week to be part of the year.</p>
              <p style="margin-bottom:0;">The first week of 2022 starts from 27/12/22 and ends in 02/01/23</p>
            </td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">06</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">d</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">Day in month (one or two digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">8</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">dd</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">Day in month (always two digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">08</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">DDD</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">Day in year (3 digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">039</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">DD</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">Day in year (2 or 3 digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">39</td>

          </tr>
          <tr class="">
            <td data-label="Example Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e342 ">D</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e345 ">Day in year (1 or 2 or 3 digits)</td>

            <td data-label="Result (using the date 2022/02/08 as an example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d82545e348 ">39</td>

          </tr>
        </tbody>
      </table>