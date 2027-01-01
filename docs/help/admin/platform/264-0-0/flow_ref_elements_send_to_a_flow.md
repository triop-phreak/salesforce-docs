---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ba9eaafcbb81ae44bc58b20d66c15d897be23c6e0df597697fb3b22eec0513
title: Send to a Flow Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_send_to_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_send_to_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb8b5ddfb5d9102a15571f3823fe6662e50d99ca5a87c0d9800162b3b5a18a5f
description: The Send to a Flow action element sends individuals to a specific Marketing Cloud on-demand flow. For example, in a segment-triggered flow, you can send a customer to a specific flow depending on the individual’s loyalty program status.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send to a Flow Marketing Flow Element

The Send to a Flow action element sends individuals to a specific Marketing Cloud on-demand flow. For example, in a segment-triggered flow, you can send a customer to a specific flow depending on the individual’s loyalty program status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Considerations

The origin and destination flows run in parallel after the element calls the destination flow. The origin flow continues to run after sending individuals to the destination flow. You can continue to run actions and logic in the origin flow after this element.

Supported flow types

- Segment-triggered flows
- List-triggered flows
- Campaign member-triggered flows
- Record criteria-triggered flows
- Automation event-triggered flows
- Activation-triggered flows
- On-demand flows