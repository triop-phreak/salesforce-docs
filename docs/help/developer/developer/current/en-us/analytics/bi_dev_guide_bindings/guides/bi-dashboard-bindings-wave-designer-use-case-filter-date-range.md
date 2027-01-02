---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecea795979ca5415bd4a43f77c9cf5f4b198fabc57c157f5abb164a48b6c4439
title: Date Range Filter Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aa9e6f743bb9b2384c257881b517f1b47abe4716a7a2e5dc7d9f81a0144bdec
products:
  - CRM Analytics
---
# Date Range Filter Interactions

Use the `asDateRange()` serialization function to bind filters based on date ranges. You can create filters using absolute or relative date ranges.

If the input data is a one-dimensional array with two elements:

- And both elements are numbers, CRM Analytics assumes the numbers are epoch times. `[1016504910000, 1016504910000]` results in `fieldName in [dateRange([2002,3,19], [2010,8,12])]`.
- Otherwise, the first element is used as the minimum and the second element is used as the maximum. `["current day", "1 month ahead"]` results in `fieldName in ["current day".."1 month ahead"]`. If one of the elements is null, the date range is open-ended. `["1 month ago", null]` results in `fieldName in ["1 month ago"..]`.

If the input data is a two-dimensional array where the outer array has two elements:

- And both nested arrays have two elements, CRM Analytics assumes the data is in the relative date array format. `[["year", -2], ["year", 1]]` results in`fieldName in ["2 years ago".."1 year ahead"]`.
- And both nested arrays have 3 elements, the nested arrays are passed to the SAQL `dateRange()` function. `[[2015, 2, 1], [2016, 2, 1]]` results in `fieldName in [dateRange([2015,2,1], [2016,2,1])]`.

If the input data is `null`, the result is `fieldName in all`, which doesn’t filter anything.

## Binding to a Date Filter Widget

For instance, let’s say you make a selection in a date widget that returns this absolute date range (in epoch format).

```json
[ {min: 1016504910000, max: 1281655993000} ]
```

You can create a filter using the returned selection data.

```javascript
q = filter q by {{row(queryFoo.selection, [0], ["min", "max"]).asDateRange("date(year, month, day)")}};
```

After evaluating the binding, CRM Analytics produces this date range filter.

```javascript
q = filter q by date(year, month, day) in [dateRange([2002,3,19], [2010,8,12])];
```

For relative dates, assume that the date widget returns these relative datas based on your selection.

```json
[ {min: ["quarter", -2], max: ["quarter", 3]} ]
```

After evaluation, this data range filters results.

```javascript
q = filter q by date(year, month, day) in ["2 quarters ago".."3 quarters ahead"];
```

## Binding to a Custom List of Date Ranges

Create a custom query with rows for each custom date range. You can specify ranges using absolute or relative dates.

To filter with absolute ranges, the results of the custom query must return absolute dates.

```json
[
    {label: "8/30/15 - 8/30/16", range: [[2015, 8, 30], [2016, 8, 30]]}
    {label: "7/30/16 - 8/30/16", range: [[2016, 7, 30], [2016, 8, 30]]}
]
```

You can create the filter based on the selected value of the source query.

```javascript
q = filter q by {{cell(queryFoo.selection, 0, "range").asDateRange("date(year, month, day)")}};
```

After CRM Analytics evaluates the binding, the filter is as shown.

```javascript
q = filter q by date(year, month, day) in [dateRange([2015, 8, 30], [2016, 8, 30])];
```

To filter with relative ranges, the source query results must be as shown.

```json
[
    {"label": "YTD", "range": ["1 year ago", "current day"]}
    {"label": "MTD", "range": ["1 month ago", "current day"]}
    {"label": "Everything up to today", "range": [null, "current day"]}
]
```

You can use this binding to create a filter based on the selected value of the source query.

```javascript
q = filter q by {{cell(queryFoo.selection, 0, "range").asDateRange("date(year, month, day)")}};
```

After CRM Analytics evaluates the binding, the filter becomes:

```javascript
q = filter q by date(year, month, day) in ["1 year ago".."current day"];
```

You can also create an open-ended range filter by specifying null as one of the relative date keywords in the source query. The bound filter is as shown.

```javascript
q = filter q by {{cell(queryFoo.selection, 2, "range").asDateRange("date(year, month, day)")}};
```

After CRM Analytics evaluates the binding, the filter becomes:

```javascript
q = filter q by date(year, month, day) in [.."current day"];
```

**note:** The SAQL function [`date_to_epoch()`](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_saql.meta/bi_dev_guide_saql/bi_saql_functions_date2epoch.htm) returns epoch seconds, but date range filters bindings require milliseconds.
