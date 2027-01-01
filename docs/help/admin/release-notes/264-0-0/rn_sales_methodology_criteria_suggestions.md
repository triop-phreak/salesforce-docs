---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064deea3162a43174e5c7fcaaf8ace8a0506deee4624c48ad90221851804fa4a
title: Generate Sales Methodology Criteria Suggestions Without a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_methodology_criteria_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_methodology_criteria_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10ca733ad44bb09f354097a1d505d02341bc98308d8ecdffe865169ef4acba63
description: Turn on a setting to generate sales methodology criteria suggestions in a nightly job, with no flow to create or maintain. Processing is faster, and suggestions use only information that the opportunity owner can access.
products:
  - Cross Cloud
release: "264"
---
# Generate Sales Methodology Criteria Suggestions Without a Flow

Turn on a setting to generate sales methodology criteria suggestions in a nightly job, with no flow to create or maintain. Processing is faster, and suggestions use only information that the opportunity owner can access.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Agentforce for an Industry add-on license. It's also included in Agentforce 1 Sales or an Industry Edition.

**When:** This change is available on a staggered basis starting in early November 2026.

**How:** If you already use Sales Methodology with Pipeline Management to generate criteria suggestions, deactivate the flow that you created from the **Process Sales Methodology Criteria Suggestions** flow template. Then, on the Sales Methodology setup page, go to the **Turn On Methodology Criteria Suggestions** step and turn on the setting.

You can't turn on this setting if your flow is active. Keep the flow deactivated to avoid duplicate suggestions. You can continue to generate flow-based suggestions if you don't turn on this setting, but we recommend turning it on to save time and reduce manual effort.

![The Turn On Methodology Criteria Suggestions step on the Sales Methodology page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/sales_methodology_criteria_suggestions_setting.png)

If you're setting up Sales Methodology for the first time and want criteria suggestions, first set up Pipeline Management and your sales methodology. Then, go to the **Turn On Methodology Criteria Suggestions** step and turn on the setting.