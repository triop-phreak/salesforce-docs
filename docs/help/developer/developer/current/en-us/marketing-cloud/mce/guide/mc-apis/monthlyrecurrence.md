---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0add8b28d533fe94ed62a1c0a99e4cac3a1346fb5426e5dee79436db6ab8d993
title: MonthlyRecurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/monthlyrecurrence.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/monthlyrecurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abc73efd0d2470ed55be6eb2a34811920288edc19c3373e9502f3bc6eef531ad
products:
  - Marketing Cloud Engagement
---
# MonthlyRecurrence

An object that contains information about monthly recurrence settings.

| Name                           | Data Type                                                               | Description                                                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `MonthlyInterval`              | Int                                                                     | Indicates interveral of monthly recurrence.                                                                                          |
| `MonthlyRecurrencePatternType` | [MonthlyRecurrencePatternTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/monthlyrecurrencepatterntypeenum.md) | Specifies pattern for monthly recurrence of an event.                                                                                |
| `ScheduledDay`                 | Int                                                                     | Indicates the day on which the recurrence is scheduled.                                                                              |
| `ScheduledDayOfWeek`           | [DayOfWeekEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dayofweekenum.md)                                       | Indicates the day of the week on which a recurrence is scheduled: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, or Saturday. |
| `ScheduledWeek`                | [WeekOfMonthEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/weekofmonthenum.md)                                   | Indicates the scheduled week in a monthly recurrence.                                                                                |
