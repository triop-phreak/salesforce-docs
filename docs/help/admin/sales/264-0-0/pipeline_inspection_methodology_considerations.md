---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adae6d748b4d9e02418bd5c8645e94c1b9a94da1ef3e119308ad4394fa968843
title: Considerations for Setting Up Sales Methodology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_methodology_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_methodology_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 107930a5f50e6890d34b464830524591a586b2e806e96568d97eb890772d27bb
description: Review these considerations before you set up a sales methodology.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up Sales Methodology

Review these considerations before you set up a sales methodology.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Pipeline Inspection.">View supported editions</a>.</td></tr></tbody></table>

## General Considerations

- Decide which methodology to use. Only one methodology can be active at a time, so choose the one that fits your business needs. Customize a pre-built methodology template or create your own.
- Review your opportunity data. Activating a methodology adds its criteria to all opportunities in Pipeline Inspection.
- Align your sales team on scoring standards. Before you turn on a methodology, confirm that sales reps understand how to score each criterion as low, medium, or high.
- Sales Methodology only suggests updates to criteria. Unlike opportunity and account fields, you can't set criteria to update autonomously.
- If you generate criteria suggestions by using a flow based on the Process Sales Methodology Criteria Suggestions flow template, the flow runs at the time that you specify. If you turn on nightly processing, the job starts generating suggestions at 11:00 PM in your org's default time zone.