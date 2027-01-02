---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f425c8beafa4abe210bb0428229e561aa2c28781e89b2f6b3e9c8ff4ed6ce2af
title: date()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-datefilter.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-datefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efb9f0eaca1c00a049f90f5fdc95a6d2e9243afb4f04e32bc813dde5cfb0c69f
products:
  - CRM Analytics
---

# date()

Returns a date that can be used in a filter. This function takes a year, a month, and a day dimension as input.

## Syntax

`date(year, month, day)`

## Usage

Specify the year, month, and day. Each input value must be a date dimension type.

```nolang
date('OrderDate_Year', 'OrderDate_Month', 'OrderDate_Day')
```

## Example

Which opportunities have your reps closed in the past 30 days? Use `date()` to select records with a close date in the past 30 days.

```nolang
q = load "DTC_Opportunity";

-- use date() to create a date that you can use in a filter
-- 'CloseDate_Year', 'CloseDate_Month', and 'CloseDate_Day' are date fields in the DTC_Opportunity data set

q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["30 days ago".."current day"];
q = group q by 'Account_Owner';
q = foreach q generate 'Account_Owner' as 'Account_Owner', sum('Amount') as 'sum_Amount';
q = order q by 'Account_Owner' asc;
```

**See Also**

- [toDate()](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-todate.md)
- [Time-Based Filtering](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.md)
