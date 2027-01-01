---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 290325acd3bba5f10439f25082a2fc6bfa54d3758306d7e6ccaa00453355f93e
title: Add Comments to the Orchestration Run Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_add_comments_to_run_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_comments_to_run_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f46c392e34322722d326adf8f7063c10bc0e5356c5f8c78400e05282b6aca6e2
description: Add custom comments to the Orchestration Run Log using variables in flows called by orchestration steps.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add Comments to the Orchestration Run Log

Add custom comments to the Orchestration Run Log using variables in flows called by orchestration steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

1. In a flow called by an orchestration step, add a variable named Comments.
    1. For Resource Type, select **Variable**.
    2. For API name, enter Comments.
    3. For Description, enter Stores custom text to be added to the Comments field in the Flow Orchestration Log.
    4. Select **Available for output**.
    5. For Data Type, select **Text**.
2. In an Assignment element in your flow, set the `Comments` variable to a string.