---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e9fff45c6ba63b0ba72a46aea3cda28b2af4f14b4c8d2155d5e24e43854a0b0
title: Replace Aura Components with LWC Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_replace_aura_components_with_lwc_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_replace_aura_components_with_lwc_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95eb019a8404b8e2a3470dac38aaa137c7afdc980c4e2c2fb33da5ae19f9b9c
description: Update your existing flows to use LWC components.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Replace Aura Components with LWC Components

Update your existing flows to use LWC components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, navigate to **Flows** and open an existing Scheduler flow.
2. Select and open an existing screen.
3. Identify the Aura component that you want to remove.
4. Note all previous input variables and their values, such as ServiceAppointment, ServiceResource, and WorkTypeGroup.
5. Remove the deprecated Aura components from the screen.
6. Drag and drop the equivalent LWC component.
7. Map all previous input variables for the LWC component.
8. If required, map the derived formFactor variable to the component's formFactor input field.
9. Save the flow as a new version and activate it.