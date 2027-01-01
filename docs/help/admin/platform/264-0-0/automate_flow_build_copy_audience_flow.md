---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d1c7d5fba0ba229c1df966e61651f64c4caa5e49e055970e332ae27f00fee3
title: Copy an Audience Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_copy_audience_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_copy_audience_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96631530818a66944bdceae11ec40db3e9062024464287f069883f1cc8bc54c6
description: Save an audience flow as a copy without disrupting live campaigns.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Copy an Audience Flow

Save an audience flow as a copy without disrupting live campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

1. In Flow Builder, click **Save As**, and then select **Save as New Flow**.
2. Under **Select Objects to Copy**, select or deselect each asset type to duplicate or link it.
    
    Emails, SMS, WhatsApp, and RCS messages are selected by default, so they're duplicated unless you deselect them.
    
    In a segment-triggered flow, the **Segment** option is deselected by default. In a list-triggered flow, the **List** option is deselected by default. In both cases, the trigger definition is linked instead of duplicated to help conserve your org's asset limits.
3. Save your work.
    
    Before creating copies, Flow Builder validates that your org has sufficient quota for the asset types that you choose to duplicate. Elements in the new flow automatically link to the newly created assets.