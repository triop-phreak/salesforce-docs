---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8494f4f570920848193770dad5d925cf1f7dc7bac5c782478a1aaca14bffeef
title: Embed Outbound Flows Into Record Pages (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_flow_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_flow_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087222456ca99dfa7bf126130718c79c7b12b01ec9a8ecef6cc380676085e710
description: When you embed a flow into a record page, users can schedule or modify appointments directly from the page. They don’t have to use the quick action, which launches the flow in a separate window and blocks users’ access to details on the page.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Embed Outbound Flows Into Record Pages (Optional)

When you embed a flow into a record page, users can schedule or modify appointments directly from the page. They don’t have to use the quick action, which launches the flow in a separate window and blocks users’ access to details on the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On the record page that you want to embed your Salesforce Scheduler flow into, from Setup, select **Edit Page**.
2. Drag the Flow component to the page.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_warning.png)
    
    Warning If you have enabled multi-resource scheduling, add the Flow component to the main region on the page. With multi-resource scheduling enabled, Salesforce Scheduler flows don’t work when added to tabs or to the sidebar on a record page.
3. In the Properties pane, from the Flow list, select the Salesforce Scheduler flow that you want to add.
4. Save your changes.