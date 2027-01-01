---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 534e0e455b7736cb26cebd2947645207e5f9fba80e7bf0aae2cbb87a91922d5b
title: Calculated Fields in Salesforce Spiff Data Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_calculated_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_calculated_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85acfc4f090a3091795425021e59308d0d0279730503a8a5b27905f66094222d
description: To use calculated fields in Salesforce Spiff data filters, the calculated field must be on the same object as the filter.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Calculated Fields in Salesforce Spiff Data Filters

To use calculated fields in Salesforce Spiff data filters, the calculated field must be on the same object as the filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

When you create a data filter, you can reference any field that Spiff calculates on the same object. A calculated field can be derived from a variety of functions, and you can use standard data filter behaviors with the calculated field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Join a calculated field to a guided rollup with `AND`. Spiff doesn't support `OR` between a guided rollup and a calculated field, another rollup, or a filter that uses a rollup. See [Rollup Filters in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_rollup.htm&release=264.0.0&type=5 "Give credit for closed deals to users who don't own the deal in Salesforce Spiff. For example, let managers receive credit for the deals closed by their team members. Or, a user on one team gets credit deals closed by another team. In Spiff, implement a rollup with a guided rollup, plan assignment custom field, or team function.").

For example, maybe you have a commission plan where reps are eligible for payment only when their Split Annual Recurring Revenue (ARR) exceeds $20,000. Reps are compensated for only the percentage split of the deal. Even if a rep secures a deal worth $20,000 in ARR and the split percentage is 50%, the rep's eligible Split ARR is $10,000, below the required threshold.

To calculate the Split ARR accurately, create another calculated field, SplitArr.

```
=SplitPercent*ARR
```

One option is using a double filter to remove records that the rep isn't paid for. Or, skip the additional filtering step with a calculated field within the data filter.

```
ClosedInPeriod AND ByRep AND Split_Percent__c != null AND SplitARR >= 20000
```

In addition, we recommend that you enclose these calculations in sub-data filters.

```
SplitPercentNotNull = Split_Percent__c != null
SplitARRMoreEqual20000 = SplitARR >= 20000

ClosedInPeriod AND ByRep AND SplitPercentNotNull AND SplitARRMoreEqual20000
```

![Enclosing calculated fields in sub-data filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_encapsulate.png)