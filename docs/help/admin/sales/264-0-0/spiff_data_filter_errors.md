---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9afbca4b3e4b08d69b502775423194b6d501fbfafe9ba4d4e01426c8a6fd40f4
title: Accumulator Errors in Salesforce Spiff Data Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc5b275e9f50c1b228f3472377cd7f6a2fa9488c829076f58ed6e02edfa19dd1
description: Accumulation starts with the data filter that a payout rule is based on and the data filter that the accumulator is using. When the accumulated value is referenced in the rule, Salesforce Spiff looks up the record’s accumulated value. An accumulator error occurs when the rule has a record that isn’t in the accumulated filter.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Accumulator Errors in Salesforce Spiff Data Filters

Accumulation starts with the data filter that a payout rule is based on and the data filter that the accumulator is using. When the accumulated value is referenced in the rule, Salesforce Spiff looks up the record’s accumulated value. An accumulator error occurs when the rule has a record that isn’t in the accumulated filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

These types of errors typically occur when a rule filter and accelerator filter aren't differentiated enough.

For example, maybe a rule and accumulator are both returning deals and renewals. But because renewals don't count toward quota relief, you want to exclude renewals from the accumulator. To resolve this error, update the accumulator filter to check the deal type and return $0 for renewals so that renewals no longer contribute to the accumulated value.

In another example, maybe a rule uses an InPeriod deals filter and an accumulator uses an InYear deals filter. Both the rule and accumulator return the same set of deals. Differentiate one of the rules. Maybe the rule has an OR statement to include a unique deal in the period, or the accumulator has an extra filter to exclude a specific deal in the period.

To help troubleshoot and identify which filter to update, try recreating data filters in the library and evaluate whether your test filters are accumulating too many records or accumulating an incorrect value.

If you want to avoid recreating complex filters, test in the Filters tab. Create a copy of a filter and add a filter for a record of set of records you want to test. Remove the original filters, one at a time, until you see records appear in the results, so that you can determine which filter was applied.

#### See Also

- [Accumulated Variables in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_accumulated_variable.htm&release=264.0.0&type=5 "An accumulated variable is like a running total, where Salesforce Spiff sums a field or value within a sorted data filter and returns a cumulative value up to a current record. An accumulated variable helps you quickly sum multiple values with fewer calculations.")