---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96d17514b51c152a355a38d3737398124043db6d43c620b8da92311a28a164c
title: Speed Up Bulk Actions by Selecting Entire Result Sets Instantly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_speed_up_bulk_actions_by_selecting_entire_result_sets_instantly.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_speed_up_bulk_actions_by_selecting_entire_result_sets_instantly.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6137ee0d518e01ee31fd37961b7977b9f832c0a96e16f16ef629913126e69703
description: Act on up to 2,000 matching records at once instead of gathering them batch by batch. Select the records already loaded in the data table, then use the contextual banner to instantly expand your selection to all matching records (up to 2,000) and pass them directly to existing action frameworks like Flow, Omnistudio, and Lightning Web Components. No more scrolling through small batches to perform bulk actions.
products:
  - Cross Cloud
release: "264"
---
# Speed Up Bulk Actions by Selecting Entire Result Sets Instantly

Act on up to 2,000 matching records at once instead of gathering them batch by batch. Select the records already loaded in the data table, then use the contextual banner to instantly expand your selection to all matching records (up to 2,000) and pass them directly to existing action frameworks like Flow, Omnistudio, and Lightning Web Components. No more scrolling through small batches to perform bulk actions.

**Where:** This change applies to Lightning Experience and Experience Cloud in Enterprise, Performance, Unlimited, and Developer editions with the Criteria-Based Search and Filter add-on license (or the Criteria-Based Search and Filter for Experience Cloud add-on license for Experience Cloud users).

**Who:** This feature is available to users with the Criteria-Based Search and Filter system permission.

**How:** Click the **Select All** checkbox on the data table to select the records currently loaded on the page. This selection triggers a contextual banner, which lets you expand your selection to all matching records (up to 2,000) and pass them to a configured Flow, Omnistudio, or custom Lightning Web Component (LWC) action.

#### See Also

- [_Salesforce Help:_ Use Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use.htm&language=en_US)