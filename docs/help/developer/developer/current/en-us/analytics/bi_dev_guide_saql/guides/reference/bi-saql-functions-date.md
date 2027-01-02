---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 081f32b1756fed386f03e96e486e0b256ad7f320f04527f80b8568653e6cbd46
title: Date Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-date.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88e27845d999733b716727c9160c2b9aa064d5c64616581e0435d9bbf8823c51
products:
  - CRM Analytics
---

# Date Functions

Use SAQL date functions to perform time-based analysis.

## Understanding How Date Information is Uploaded to Analytics

When you upload a date field to Analytics, it creates dimension and measure fields to contain the date and time information. You can use SAQL date functions to convert the dimensions and measures to dates. You can then use the dates to sort, filter, and group data in your SAQL queries.

For example, suppose that you upload a dataset that contains the CloseDate date field.

![Screenshot of a datasaet.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_date_upload_dataset.png)

During the dataflow processing, Analytics creates these fields. All the fields are dimensions, except for the epoch fields, which are measures.

| Field               | Description                                                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CloseDate           | A dimension containing the date and time. For example, 2018-02-25T00:00:03.000Z. You can’t use this string in a date filter. Instead, ‘cast’ it to a date type using `toDate()`. |
| CloseDate (Day)     | Dimension containing the day in the month, for example 30.                                                                                                                       |
| CloseDate (Hour)    | Dimension containing the hour, for example, 11. If the original date did not contain the hour, this field contains 00.                                                           |
| CloseDate (Minute)  | Dimension containing the minute, for example, 59. If the original date did not contain the minute, this field contains 00                                                        |
| CloseDate (Month)   | Dimension containing the month, for example, 12.                                                                                                                                 |
| CloseDate(Quarter)  | Dimension containing the quarter, for example, 4.                                                                                                                                |
| CloseDate (Second)  | Dimension containing the second, for example, 59. If the original date did not contain the second, this field contains 00.                                                       |
| CloseDate (Week)    | Dimension containing the week, for example, 52.                                                                                                                                  |
| CloseDate_day_epoch | Measure containing the UNIX epoch time, which is the number of days that have elapsed since 00:00:00, Thursday, 1 January 1970.                                                  |
| CloseDate_sec_epoch | Measure containing the Unix epoch time in seconds. Seconds epoch time is the number of seconds that have elapsed since 00:00:00, Thursday, 1 January 1970.                       |

Analytics creates fields ending in `_Fiscal` for dates associated with a custom fiscal year. Querying dates with this field works the same way as it does for standard fiscal years.

- **[daysBetween()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-between.md)**


    Returns the number of days between two dates. This function is only valid in a `foreach` statement.

- **[date_diff()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-diff.md)**


    Returns the amount of time between two dates. This function is only valid in a `foreach` statement.

- **[now()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-now.md)**


    Returns the current datetime in UTC. This function is only valid in a `foreach` statement.

- **[date()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-datefilter.md)**


    Returns a date that can be used in a filter. This function takes a year, a month, and a day dimension as input.

- **[toDate()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-todate.md)**


    Converts a string or Unix epoch seconds to a date. Returns a date that can be used in another function such as `daysBetween(​)`. The returned date cannot be used in a filter.

- **[date_to_epoch()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date2epoch.md)**


    Converts a date to Unix epoch seconds.

- **[date_to_string()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date2string.md)**


    Converts a date to a string.

- **[toString()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-2string.md)**


    Converts a date to a string.

- **[Time-Based Filtering](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.md)**


    SAQL gives you many ways to specify the range of dates that you want to look at, such as "all ops from the last fiscal quarter" or "all cases from the last seven days".

- **[Day in the Week, Month, Quarter, or Year](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-dayinweek.md)**


    Returns the day in the specified time period for a given date. These functions answer questions like "do we close more deals at the beginning or end of a quarter?".

- **[First Day in the Week, Month, Quarter, or Year](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-firstday.md)**


    Returns the date of the first day in the specified week, month, quarter, or year.

- **[Last Day in the Week, Month, Quarter, or Year](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-lastday.md)**


    Returns the date of the last day in the specified week, month, quarter, or year.

- **[Number of Days in the Month, Quarter, or Year](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-numdays.md)**


    Returns the number of days in the month, quarter, or year for the specified date.

- **[Date Formats](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-date-formats.md)**


    For Date fields, specify the format of the date by using one of the following supported formats. Dates must match the format exactly and can't have any extra text.

**See Also**

- [Analyze Your Data Over Time](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/concept/bi-saql-examples-dates.md)
