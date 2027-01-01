---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bfc54a0d9290b7aedf54085519d0d624487a5413def86d6ef48da343dc29fdc
title: Consumption Management Lifecycle Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_sum_statuses_through_cnsmptn_mngmnt_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_sum_statuses_through_cnsmptn_mngmnt_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18bb8af51a00baf5783c3fa037e8e3b711646b4da200b0ccd52e2f8778c308ee
description: The successful processing of consumption data involves status changes across the interlinked summaries—Usage Summary, Usage Ratable Summary, and Liable Summary. The entire flow, from raw usage data in the transaction journal to the calculation of net unit rates and the creation of invoice-ready data, is managed through these coordinated summaries.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Management Lifecycle Statuses

The successful processing of consumption data involves status changes across the interlinked summaries—Usage Summary, Usage Ratable Summary, and Liable Summary. The entire flow, from raw usage data in the transaction journal to the calculation of net unit rates and the creation of invoice-ready data, is managed through these coordinated summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

![Summary Statuses Flowchart for Consumption Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/usage_mgmt/um_cnsmptn_mgmt_sum_statuses_flowchart.png)

## Transaction Journal

A transaction journal records consumption for a usage-based product. The Create Usage Summary Data Processing Engine job aggregates transaction journal entries into the usage summary for the corresponding summary period.

  
| Status | What Does It Mean? | Processing Job |
| --- | --- | --- |
| Pending | The transaction journal entry hasn’t been aggregated into a usage summary. The entry remains pending if its timestamp is outside the applicable summary period or the corresponding usage summary has reached Usage Summary Complete. | Create Usage Summary Data Processing Engine job |
| Processed | The transaction journal entry is aggregated into the corresponding usage summary. The Usage Summary field on the transaction journal identifies the updated summary. | Create Usage Summary Data Processing Engine job |

## Usage Summary

The usage summary stores the aggregated transaction journal entries and drawdown results for a specified period.

  
| Status | What Does It Mean? | Processing Job |
| --- | --- | --- |
| New | Zero-value usage summary record is created. | Create Empty Summaries batch job |
| Usage Summary In Progress | Usage summary is being updated with consumption data provisionally. | Create Usage Summary Data Processing Engine job |
| Usage Summary Complete | The time period to rate the consumption data along with the waiting period is achieved for the linked usage summary. The usage summary is frozen and sent for drawdown. After the Usage Summary reaches this state, no transaction journal entries are considered for the specified period. | Create Usage Summary Data Processing Engine job |
| Drawdown Complete | Consumption drawdowns are processed, and the overages are added to the usage summary. The usage summary is sent to generate the ratable summary. | Process Consumption Overages batch job |
| Ratable Summary Complete | Ratable summary is generated for the usage summary. | Create Ratable Summary batch job |
| Liable Summary Complete | Liable summary is generated for the usage summary. | Usage Liable Summary DPE Job |

## Usage Ratable Summary

The usage ratable summary stores the aggregated usage summaries and the calculated rates at which the overages are charged.

  
| Status | What Does It Mean? | Processing Job |
| --- | --- | --- |
| New | Zero-value usage ratable summary record is created. | Create Empty Summaries batch job |
| Rating In Progress | The provisional rating of the usage ratable summary is complete. During the provisional rating run, the rating process rates the usage summary cumulatively, and the calculated rate is reevaluated as new usage is recorded throughout the billing cycle. | Create Ratable Summary batch job |
| Summary Created | Usage ratable summary is updated with the aggregated usage summaries after the billing period is complete. | Create Ratable Summary batch job |
| Rating Complete | Usage ratable summary is updated with the net unit rate applicable for the overages. | Retrieve Net Unit Rates for Ratable Summary batch job |
| Rating Failed | Usage ratable summary failed to record the net unit rates and couldn’t be updated. | Net Unit Rate batch job |

## Liable Summary

The liable summary stores the calculated overages for the services and the amount that’s charged for these overages.

  
| Status | What Does It Mean? | Processing Job |
| --- | --- | --- |
| New | Zero-value usage summary record is created. | Create Empty Summaries batch job |
| Liable Summary In Progress | Liable summary is updated with provisional data, including the current running overage amount and the total unbilled usage quantity for the billing period to date. | Create Liable Summary DPE Job |
| Liable Summary Complete | Liable summary is updated with the details of overages and the applicable net unit rate. | Create Liable Summary DPE job |
| Ready for Invoicing | The billing cycle is completed for the liable summary, and the liable summary is ready for invoicing. | Create Liable Summary DPE job |