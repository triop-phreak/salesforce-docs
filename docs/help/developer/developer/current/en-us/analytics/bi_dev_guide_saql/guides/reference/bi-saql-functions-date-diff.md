---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c2fccaf6f695a7e0cee328e9f6d0220512b5c29cb89803517de7120773fe721
title: date_diff()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-date-diff.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-diff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9449f0a247b37540d04154144cc14e1502842a3496c2872d6ec96614b3178cb
products:
  - CRM Analytics
---

# date_diff()

Returns the amount of time between two dates. This function is only valid in a `foreach` statement.

## Syntax

`date_diff(datepart,startdate,enddate)`

_datepart_ specifies how you want to measure the time interval:

- `year`
- `month`
- `quarter`
- `day`
- `week`
- `hour`
- `minute`
- `second`

_startdate_ specifies the start date.

_enddate_ specifies the end date.

## Usage

Returns the time difference between two dates in years, months, or days. For example,

`date_diff("year", toDate("31-12-2015", "dd-MM-yyyy"), toDate("1-1-2016", "dd-MM-yyyy"))` returns 1.

If _startdate_ is after _enddate_, the difference is returned as a negative number.

You must use `date_diff()` in a `foreach()` statement. You cannot use this function in `group by`, `order by`, or `filter` statements.

The maximum amount of time returned is 9,223,372,036,854,775,807 nanoseconds. This maximum amount of time can be measured in any supported _datepart_ value (nanoseconds aren't supported). For example, in days, the maximum amount of time returned is 106,751.99 days (excluding leap seconds).

## Example - How Many Weeks Did Each Opportunity Take to Close?

Use `date_diff()` with _datepart_ = `week` to calculate how long, in weeks, it took to close each opportunity.

```nolang
q = load "DTC_Opportunity";
q = foreach q generate date_diff("week", toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch) ) as 'Weeks to Close';
q = order q by 'Weeks to Close';
```

## Example - How Long Ago Was an Opportunity Closed?

Use `date_diff()` with _datepart_ = `month` to calculate how many months have passed since each opportunity closed. Use `now()` as the end date.

```nolang
q = load "DTC_Opportunity";
q = foreach q generate date_diff("month", toDate(CloseDate_sec_epoch), now() ) as 'Months Since Close';
q = order q by 'Months Since Close';

```

**See Also**

- [daysBetween()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-between.md)
- [now()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-date-now.md)
- [Calculate How Long Activities Take](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/concept/bi-saql-examples-daysbetween.md)
- [date_diff(datepart, startdate, enddate)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/concept/bi-saql-functions-timezone-date-diff.md)
