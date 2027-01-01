---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13f3354cfe0765cfb730fc4d25337595212a4cc6bc8c8f77ec4d76cfea8d466f
title: end_of_quarter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_end_of_quarter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_end_of_quarter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61b4c65fab12568620a8e88ca2d62cb79d854ef24d30fe0ef0a9dd87a0dbb9f
description: Returns the last day of the quarter for a specific date or time value in Salesforce Spiff. The return format is YYYY-MM-DD. If you've specified fiscal year dates that are different from standard calendar dates, use the end_of_fiscal_quarter() function instead.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# end\_of\_quarter

Returns the last day of the quarter for a specific date or time value in Salesforce Spiff. The return format is YYYY-MM-DD. If you've specified fiscal year dates that are different from standard calendar dates, use the `end_of_fiscal_quarter()` function instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
end_of_quarter(date_or_time)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| date\_or\_time | Required | The Date or Date & Time value to evaluate. This argument supports any date functions. |

## Example

Return the last day of the quarter in which a deal closes.

```
=end_of_quarter(CloseDate)
```

#### See Also

- [Year, Quarter, or Month Functions](https://help.salesforce.com/s/articleView?id=sales.spiff_functions_date_period.htm&release=264.0.0&type=5 "Functions for the beginning and end of a year, quarter, or month in Salesforce Spiff help you compare data during the specified time period. Combine these functions with other functions that process dates.")
- [end\_of\_fiscal\_quarter](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_end_of_fiscal_quarter.htm&release=264.0.0&type=5 "Returns the last day of the fiscal quarter for a specific date or time in Salesforce Spiff. The return format is YYYY-MM-DD. If you haven't specified fiscal year dates in Spiff, this function falls back to a standard calendar year.")