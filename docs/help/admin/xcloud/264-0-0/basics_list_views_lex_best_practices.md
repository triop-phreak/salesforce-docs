---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5dd55e26797525f81603141a4aaf4a60b58998b7f7f6b9f6b3a243086662f35
title: Improve List View Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_list_views_lex_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_list_views_lex_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384a28a0e89d86a6114dfd303026f0fc5c7622e282b7f969c5d0790ccd9f5cc7
description: Develop a list view maintenance strategy and speed up your list views by optimizing their filters.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Improve List View Performance

Develop a list view maintenance strategy and speed up your list views by optimizing their filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To make sure that performance doesn’t degrade over time, develop a strategy and governance process on how to manage your Salesforce org’s list views. Ensure that these processes are easily repeatable.

- Segment your users into groups with specific analytics requirements and use cases.
- Use a centralized group to manage your org’s analytical needs.
- Use a feedback process that allows the centralized group to create and manage new list views.
- Train your users on your overall management strategy.
- To manage your data growth, develop an archival process.
- Use a representative test group to simulate list view usage in production.

A list view’s filters can have a significant impact on how it performs. Make your filters as specific as possible. The number of records in your org and the number of records a user has access to can also affect performance.

If your list view returns over 2,000 records, use a report instead. List view results are truncated at 2,000 records, so a filter set that returns over 2,000 records spends extra time querying records it can’t display. To improve your list view’s performance and reduce the number of records returned in your queries, consider these tips.

- Use the EQUALS operator instead of the CONTAINS operator.
- Use the AND statement instead of the OR statement.
- Use start date, end date, and relative date filters.
- Limit the scope of the filters to an individual or their team.
- Limit record access to only the necessary users and profiles.
- Reduce the number of fields displayed.