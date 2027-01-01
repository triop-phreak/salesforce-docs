---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20cdbdf7af701c418dafcffe8f08780853ead2cb30cbcd852a05ace412f67e1b
title: Root Cause Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_root_cause.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d10f5889f1fabcae41206932eb2ce218df988267ec6ee3ac55628d9986cfc021
description: When a KPI target isn't met, root cause analysis identifies the conditions under which the risk of a KPI violation is higher or lower, and reports each condition as a finding with statistics that quantify its impact.
products:
  - Data 360
release: "264"
---
# Root Cause Analysis

When a KPI target isn't met, root cause analysis identifies the conditions under which the risk of a KPI violation is higher or lower, and reports each condition as a finding with statistics that quantify its impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Each condition is a sub-population of cases, such as a region, channel, product type, or resource. The sub-population is drawn from the KPI population—the full set of cases evaluated against the KPI. Root cause analysis compares the cases that fulfill the condition against the cases where the condition doesn't hold. The more context your data contains, the more meaningful the findings. Root cause analysis works best when your event log includes rich case attributes.

Root cause analysis selects the findings that are most informative, using decision tree mining techniques to rank the conditions that best explain the KPI violations.

Each finding is a card that describes a condition and reports these statistics.

- **Violation rate**—the percentage of cases that fulfill the condition and violate the KPI.
- **Inverse violation rate**—the percentage of cases that don't fulfill the condition and violate the KPI.
- **Risk increase**—the difference between the violation rate and the inverse violation rate. A risk increase of 5% means a case that fulfills the condition is 5 percentage points more likely to violate the KPI.
- **Risk ratio**—the ratio of the violation rate to the inverse violation rate. A risk ratio of 2 means cases that fulfill the condition are twice as likely to violate the KPI as cases that don't.
- **Sub-population**—the number of cases that fulfill the condition.
- **Sub-population percentage**—the sub-population as a percentage of the KPI population. A small sub-population with a high risk increase identifies a narrow but high-impact group to investigate.

The sign of the risk increase classifies each finding as negative or positive. The labels describe how the condition affects your KPI, not whether the risk increase is above or below zero.

- A **negative finding** has a positive risk increase. Cases that fulfill the condition violate the KPI more often than cases that don't, so the condition hurts your KPI and needs attention. A negative finding is also called negative deviance.
- A **positive finding** has a negative risk increase. Cases that fulfill the condition violate the KPI less often than cases that don't, so the condition helps your KPI and shows you what's working. A positive finding is also called positive deviance.

![Example: Read a Finding End to End](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Example: Read a Finding End to End

Suppose your KPI target is for at least 95% of cases to complete in under 12 days. Your event log has 2,000 cases, and root cause analysis returns a finding for the condition invoice amount of 50,000 or more. The finding reports these statistics.

- **Sub-population**: 500. That's the number of cases that fulfill the condition, so 500 cases have an invoice amount of 50,000 or more.
- **Sub-population percentage**: 25%. The 500 cases that fulfill the condition are a quarter of the 2,000 cases in the KPI population.
- **Violation rate**: 7%. Of the 500 cases that fulfill the condition, 7%, or about 35 cases, miss the 12-day target.
- **Inverse violation rate**: 3%. Of the 1,500 cases that don't fulfill the condition, 3% miss the target.
- **Risk increase**: 4 percentage points. That's the difference between the violation rate and the inverse violation rate (7% − 3%), so a case with a high invoice amount is 4 percentage points more likely to miss the target.
- **Risk ratio**: about 2.3. That's the ratio of the violation rate to the inverse violation rate (7% to 3%), so a case with a high invoice amount is roughly 2.3 times as likely to miss the target as a case without one.

Because the risk increase is positive, the finding is negative: the high-invoice condition raises the violation rate. The condition affects a quarter of your cases, so it's a strong candidate for investigation.

In the same analysis, the condition country of Canada shows a violation rate of 2% against an inverse violation rate of 6%. The risk increase is a negative 4 percentage points, and the risk ratio is about 0.3, so the finding is positive: cases from Canada beat the target. Study what the Canada process does differently, and apply it to other regions.

- **[Perform Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause_analysis.htm&release=264.0.0&type=5)**  
    Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.
- **[Example: Find the Root Cause of a KPI Threshold Alert](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_root_cause_scenario.htm&release=264.0.0&type=5)**  
    Walk through a complete root cause analysis scenario—from identifying a KPI threshold alert to pinpointing the attribute values driving poor performance.