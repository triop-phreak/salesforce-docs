---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92c991ac263f6d53ae88f4621e11e391f5b44601c1b4371adc8d090e7758c5ce
title: Date and Datetime Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_types_and_date_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_types_and_date_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8c2af2be7bd27feb2b94d47fdf49970e6e495a7894d8146fca43529bcca59e5
description: Data 360 supports date and datetime data types.
products:
  - Data 360
release: "264"
---
# Date and Datetime Formats

Data 360 supports date and datetime data types.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Refer to [DateTime offsets in CDP](https://help.salesforce.com/s/articleView?id=000394441&type=1&language=en_US) if you’re adjusting for a data stream created before Winter ’23.

A field with a date or datetime data type must be accompanied by a date and time format. Data 360 references this format while parsing the data and writing it into a data lake object (DLO).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning

The system suggests a date or datetime format based on a small sample of your source data, and it is your responsibility to verify the suggestion. If you accept an incorrect suggested format without reviewing it, your data can be corrupted without failures.

For example, if your source data uses MM/DD/YYYY but the system suggests DD/MM/YYYY, a date like 03/07/2024 will be interpreted as July 3, 2024, instead of March 7, 2024.

To avoid data corruption, manually verify that the suggested format matches your source data exactly before proceeding. Review multiple rows of your source file or data stream to confirm the correct format. If the system's suggestion doesn’t match your data, edit the format manually.

![Verify and edit the suggested date format to prevent data corruption.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_datetimeformats.png)

Data 360 recommends the applicable data type by reviewing the incoming raw data. It also suggests the format. If you choose to override a date type to a datetime or a datetime to a date type, make sure that the format stays the same so that it still reflects the format in the raw data.

Overrides are only available for file-based connectors (Amazon S3 Storage, Google Cloud Storage, Azure Storage, and SFTP).

The table samples the overriding behavior between date and datetime data types for these scenarios.

- **Raw Data:** Incoming data from the data source.
- **Recommended Data Type:** Data type auto-detected by Data 360.
- **Recommended Date and Time Format:** Date format suggested by Data 360 based on the raw data.
- **Overridden Data Type:** User specified data type.
- **Overridden Date and Time Format:** The date and time format that applies when overriding the data type.
- **Stored Format:** Format of the data stored in the DLO.

     
| Raw Data | Recommended Data Type | Recommended Date and Time Format | Overridden Data Type | Overridden Date and Time Format | Stored Format |
| --- | --- | --- | --- | --- | --- |
| 06/14/2022 | Date | MM/dd/yyyy | DateTime | MM/dd/yyyy | 06/14/2022 00:00:00 UTC |
| 06/14/2022 22:00:00 PST | DateTime | MM/dd/yyyy HH:mm:ss ZZZ | Date | MM/dd/yyyy HH:mm:ss ZZZ | 06/14/2022 |
| 06/14/2022 02:00:00 | DateTime | MM/dd/yyyy HH:mm:ss | Date | MM/dd/yyyy HH:mm:ss | 06/14/2022 |

The table shows the date and time pattern strings and their definitions. Use this table when validating the date and time format suggested for each field. The patterns are case-sensitive and failure to differentiate between cases can produce vastly different results. For example, “MM” is used to represent the month while “mm” represents the minute.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65647e239">Letter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65647e242">Date or Time Component</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65647e245">Examples</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">G</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Era designator</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">AD</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">y</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">1996, 96</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">Y</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Week-based year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">
            <p>December 31, 2019</p>
            <p style="margin-bottom:0;">Output is 2020, as December 31 falls in the first week of
              2020.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">M</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Month in year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">July, Jul, 07</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">w</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Week in year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">27</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">W</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Week in month</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">2</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">D</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Day in year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">189</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">d</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Day in month</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">F</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Day of week in month</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">2</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">E</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Day name in week</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">Tuesday, Tue</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">U</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Day number of week (1 equals Monday, 7 equals Sunday)</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">1</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">a</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">AM or PM marker</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">PM</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">H</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Hour in day (0-23)</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">0</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">k</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Hour in day (1-24)</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">24</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">K</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Hour in AM or PM (0-11)</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">0</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">h</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Hour in AM or PM (1-12)</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">12</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">m</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Minute in hour</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">30</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">s</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Second in minute</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">55</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">S</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Millisecond</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">978</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">z</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Time zone</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">Pacific Standard Time, PST, GMT-08:00</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">Z</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Time zone</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">-0800</td>

        </tr>
        <tr class="">
          <td data-label="Letter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e239 ">X</td>

          <td data-label="Date or Time Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e242 ">Time zone</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d65647e245 ">-08, -0800, -08:00</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example If your dataset has a value like 2001-07-04T12:08:56.235-0700, the datetime format is mapped to this pattern according to the format yyyy-MM-dd ‘T’ HH:mm:ss.SSSZ.

- 2001 is the year 2001, represented as yyyy
- 07 is the month July, represented as MM
- 04 is the day in month, represented as dd
- T is a literal to separate the date from the time
- 12 is the hour in the day on a (0–23 hour clock), represented as HH
- 08 is the minute in the hour, represented as mm
- 56 is the seconds in the minute, represented as ss
- 235 is the milliseconds, represented as SSS
- \-700 is the time zone, represented as Z

## Ambiguous Date Formats

You might need to override a date format if the incoming values are ambiguous. For example, if all the sampled values have month and day parts like 01-02, Data 360 arbitrarily interprets it as either January 2 or February 1. However, if you apply the necessary context with the date and time pattern, the ambiguity is rectified.

If the month and day positions are reversed, the system may interpret the date as being years ahead, resulting in unexpected or future-dated records.

We don’t recommend using time zones represented by alphabetic abbreviations, such as EST, WST, or CST, because they can result in ambiguous interpretation. For example, CST can mean China Standard Time (UTC+8), Cuba Standard Time (UTC-5), and North American Central Standard Time (UTC-6).

Time zone abbreviations aren’t supported.