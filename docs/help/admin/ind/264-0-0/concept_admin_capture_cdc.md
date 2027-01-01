---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1d89db8e227f09a491d4e03049ea9ee073b077843389e3062486e274b379422
title: How Changed Data Is Captured in Einstein Relationship Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_admin_capture_cdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_admin_capture_cdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4c3498df712f765cdf6f6193ed479f92419c3fa3e77243b73e2f78a937a0c0
description: Let’s understand how any change in the data is captured in Einstein Relationship Insights.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Changed Data Is Captured in Einstein Relationship Insights

Let’s understand how any change in the data is captured in Einstein Relationship Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition with Einstein Relationship Insights Basic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in:&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

Any subsequent change to the person or company record within Salesforce is also processed by the Einstein Relationship Insights data engine. The Relationship recommendations related to the record are also updated according to the change. For instance, if a company record is deleted from Salesforce records, any relationships involving that company record don’t appear in the Relationships graph.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_note.png)

Note The changed data captured in Einstein Relationship Insights is 99.9% accurate. Some of the updates or deletions in Salesforce records aren’t reflected immediately in Einstein Relationship Insights.