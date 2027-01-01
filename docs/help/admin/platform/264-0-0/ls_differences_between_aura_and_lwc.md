---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1a5e18dda9aed06046e96af2ac98916be4ad4c048908764473efb2fead5ab5b
title: Changes Between Aura and LWC Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_differences_between_aura_and_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_differences_between_aura_and_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c8755f7e00ccc7f8646fe9967855810879e63285d7b7389531f7b38bfc4a7ee
description: Review the following UI and functional changes before you migrate to LWC.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Changes Between Aura and LWC Components

Review the following UI and functional changes before you migrate to LWC.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- For some components, a new output variable to determine the form factor is now available. This output variable is added to before a point where the form factor is decided. If you're using your own custom flows and components, write logic to derive the form factor. This affects the following components:
    - Select Work Type
    - Appointment Type Selector
    - Select Service Territory
- When multi-resource scheduling is enabled, the time slot picker features an updated user interface. The list of resources displays as a list instead of as circles.
- The advanced search dialog in LWC components functions differently than in Aura components.
    
    - Aura: Users can create a new resource directly from the search dialog if none is available.
    - LWC: Users can search for resources using the search dialog, but they cannot create a new Service Resource record from it. Ensure that you create and activate all necessary service resources before scheduling.