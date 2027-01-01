---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4124feca089ee97d8189e336b5eaa9bb1a6edd966735732e22f2dc9ec6cdeacb
title: Context Filter Capabilities and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_context_filters_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65450e2166304a71d8f6654d562e728f8e5b2f9b0ca4894c973e7c62e5dfc122
description: Review supported capabilities and limits for context filters in Salesforce Document Generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Context Filter Capabilities and Limits

Review supported capabilities and limits for context filters in Salesforce Document Generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Context Filter Reference

 
| What’s Supported | Details |
| --- | --- |
| Maximum conditions | Five |
| Condition logic | AND only |
| Sorting | One attribute |
| Limit | Required when you specify sorting. For example, to fetch and sort all matching records without restricting the results, enter a sufficiently high limit value. |
| Filter scope | Context definition |
| Filters per template | One |
| Runtime selection | Not supported |
| Error handling | Fails if the attribute isn’t mapped |