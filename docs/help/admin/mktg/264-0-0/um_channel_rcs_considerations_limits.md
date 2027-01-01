---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4923d60321d077d12bb3796df7b03371e9191c73ec452850bafba328720024d3
title: RCS Considerations and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_considerations_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_considerations_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32194437d1539dbdfab004834e3af081aec23f7c515c903ae90ccf1234b166b4
description: Review these limitations and constraints before deploying RCS to your support reps.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# RCS Considerations and Limits

Review these limitations and constraints before deploying RCS to your support reps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Digital Engagement add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## Not Available in This Release

- Rich text (bold), rich cards, and carousels
- Read receipts and typing indicators
- Triggered outbound messaging (automated notifications from record-triggered flows)
- vCard sharing

## Component Constraints

- Chip Labels for suggestion buttons are limited to 25 characters.
- A single component supports up to 11 suggestion buttons.

For details on creating and configuring Guided Actions components, see [Create Messaging Components for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions.htm&release=264.0.0&type=5 "Messaging components define the interactive content that your support reps and Agentforce agents send in RCS conversations. RCS uses the Guided Actions component type, which presents tap-to-reply suggestion buttons that guide the customer's next action. Create at least one component before your channel goes live.").

## Storage

Message transcripts are stored permanently. Files count toward your org's file storage limits.