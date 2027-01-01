---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765a65846490c768c32f4c350e3ec4662e4cee3018c9a0ce9335b02646f63dd6
title: CME - DRO Change of Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_dro_change_of_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_dro_change_of_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36178641dc310d4539642e4b8fe4c3b06a653e916a1ef9ad6642cc80a42e57d2
description: In a Change of Plan (COP) order, the system manages both the replaced asset and the new replacement product within a single order. This unified process ensures an easy transition between old and new offers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CME - DRO Change of Plan

In a Change of Plan (COP) order, the system manages both the replaced asset and the new replacement product within a single order. This unified process ensures an easy transition between old and new offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

A few use case scenarios for these instances:

- You're upgrading, swapping, or changing the current postpaid plan for a different one as part of a promotional offer. During this transition, the system retains specific commercial and technical products while modifying or replacing others. This implementation ensures the fulfillment plan updates only the necessary components while maintaining stable underlying services.
- You’re migrating from CME v1 to CME v2 SKUs. During this replacement, retains certain underlying licenses, and changes the others.

Bundle replacement involves mixed component actions such as dropped, added, and substituted. A single order can swap multiple bundles. The DRO system handles complex orders, such as replacements or moves. It analyzes the line item actions and their relationships to generate a precise FOLIs. These FOLIs deactivate or update the fulfillment assets.