---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4a800a0be2ee794ec8741e3e128b0295e03dd67fc0fc73785bdf43b5ab19b8
title: Data Filter Examples in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6bc386d25af082f767a8435f128af49690eec5d7352d4ff808a06d04365c3c1
description: The possibilities for data filters in Salesforce Spiff are extensive, depending on the complexity and depth of your data. For best performance, get as specific as possible with a filter before you add a calculation. Simple Guided or Nested Guided mode can help you easily create simple, useful filters. With Nested Guided mode, combine prebuilt data filters together using AND or OR operators.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Data Filter Examples in Salesforce Spiff

The possibilities for data filters in Salesforce Spiff are extensive, depending on the complexity and depth of your data. For best performance, get as specific as possible with a filter before you add a calculation. Simple Guided or Nested Guided mode can help you easily create simple, useful filters. With Nested Guided mode, combine prebuilt data filters together using AND or OR operators.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## ByRep

Show all deals associated with a certain rep. This filter is available by default.

```
OwnerId = rep.Id
```

In Salesforce, the OwnerId field on the Opportunity object identifies the rep that closed a deal, but you can reference a different field.

## ClosedWon

Show all deals that are closed and won. This filter is available by default.

```
(IsClosed=TRUE) AND (IsWon=TRUE)
```

In Salesforce, the IsClosed and IsWon fields on the Opportunity object specify these statuses. This filter shows all deals for all reps and statement periods.

![Condition for ClosedWon filter in Simple Guided mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_closedwon.png)

## InPeriod

Show only deals with a close date in a specific period. This filter is available by default. For example, show deals that closed within the current month or deals that closed before the start of a statement period.

```
date_between?(CloseDate, statement_period.start_date, end_of_period(statement_period.start_date))
```

In Designer, create a filter on the Deals object and select these values.

- CloseDate
- isWithin
- Current Period

![Condition for InPeriod filter in Simple Guided mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_inperiod.png)

## ClosedInPeriod

Show only deals that are closed and won by a specific rep within a specific statement period.

```
ByRep AND InPeriod AND ClosedWon
```

In Designer, create a filter on the Deals object and join the prebuilt ByRep, InPeriod, and ClosedWon filters with `AND` operators.

![Condition for ClosedInPeriod filter in Simple Guided mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_closedinperiod.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip When you enter the name of a filter that's already been created, the name changes color to indicate that Spiff recognizes the filter.

## By String Value

When you're filtering string data types, enclose strings in quotes and pay close attention to spelling and capitalization.

## Find All Possible Field Values

To return a list of all possible values for a field, create a data filter for the object that returns all types, then create a calculated field on the object.

For example, to return all opportunity types, create this data filter.

```
TypeNotNull = Type != null
```

Then create this calculated field on the Opportunity object.

```
UniqueTypeList = concat(transform_list(unique_by(TypeNotNull, Type), Type))
```