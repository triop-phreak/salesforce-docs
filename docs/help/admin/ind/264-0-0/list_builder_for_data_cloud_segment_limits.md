---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39e78c7dbdedf49be70d517fb0283bdbd6d0820796070d3134bee55984e7ee08
title: Limitations of List Builder for Data Cloud Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/list_builder_for_data_cloud_segment_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a26c6341547043795cf5d17dcc089b51952b962773e9cd285d5089c5bc07ce7
description: Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Limitations of List Builder for Data Cloud Segment

Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access List Builder for Data Cloud Segment in their Salesforce org, including Companion org, through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

Consider these limitations when you use List Builder for Data Cloud Segment to create actionable lists.

- An actionable list can have up to 10 fields.
- An actionable list can contain up to 50,000 records at a time. When an actionable list reaches 50,000 records, the list creator receives an email notification from List Builder for Data Cloud Segment.
- When an actionable list syncs with the associated Data Cloud segment, new records from the segment are randomly selected and added to the actionable list.
- When an actionable list syncs with the associated Data Cloud segment, the actionable list can look up to 1 million records in the segment for adding or updating records.
- A Salesforce org can have up to 400 actionable lists that are created from Data Cloud segments.