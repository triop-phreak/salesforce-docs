---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 807ca34919978fbcf0f315e2d01ed3ff74ab23e874b4b8c399e2ec09018f8114
title: Run a Batch Data Transform in Data Cloud Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_run_batch_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_run_batch_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5698116a54bd7fd03fbf159dbddbad227a33f31a18987fe626c11de353fcef19
description: Run a batch data transform in Data 360 (formerly Data Cloud).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Run a Batch Data Transform in Data Cloud Action

Run a batch data transform in Data 360 (formerly Data Cloud).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Run Batch Transform**.

## Set Input Values

Use values from earlier in the flow to set an input for the action.

 
| Input Parameter | Description |
| --- | --- |
| **Batch Transform Name** | Required. The name or the record ID of the batch data transform to run. |