---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 058aa4f3a466453b30a7db08843cae2b7187cec8e305a6177f7c475adda86e27
title: YearlyRecurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/yearlyrecurrence.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/yearlyrecurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3dfb63c3a238839f9cd085568f118c93399c749acc2c46e4ab0d0e9224c4ffb
products:
  - Marketing Cloud Engagement
---
# YearlyRecurrence

## Properties

| Name                          | Data Type                                                             | Description                                                                                                            |
| ----------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ScheduledDay`                | Int                                                                   | Indicates the day on which the recurrence is scheduled.                                                                |
| `ScheduledDayOfWeek`          | [DayOfWeekEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dayofweekenum.md)                                     | Indicates the scheduled day in a weekly recurrence: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, or Sunday. |
| `ScheduledWeek`               | [WeekOfMonthEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/weekofmonthenum.md)                                 | Indicates the scheduled week in a monthly recurrence.                                                                  |
| `ScheduledMonth`              | [MonthOfYearEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/monthofyearenum.md)                                 | Indicates the scheduled month in a yearly recurrence.                                                                  |
| `YearlyRecurrencePatternType` | [YearlyRecurrencePatternTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/yearlyrecurrencepatterntypeenum.md) | Defines the recurrence pattern within a specified year. Possible values: `ByDay`, `ByWeek`, or `ByMonth`.              |
