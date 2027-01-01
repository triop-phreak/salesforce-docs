---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b3e6db474a01e06859e50257eab154946f4eba27d21f2fb5eb49528265afd85
title: Design Considerations for Setting Up Ad Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_prods_design_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_design_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef56b0aebb92e04eaf1fb51623c67c4ab1b6ab822250d8b22c37cf790c9ea732
description: Learn the essential scope guidelines and guardrails for AI-assisted ad product setup. Use these guidelines to maintain data integrity across your catalog structures.
products:
  - Media
release: "264"
---
# Design Considerations for Setting Up Ad Products

Learn the essential scope guidelines and guardrails for AI-assisted ad product setup. Use these guidelines to maintain data integrity across your catalog structures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Review these design considerations and scope boundaries:

- Single media type: The setup runs for one product type at a time (Digital, Linear TV, or Radio). The setup doesn't support print media type.
- Inventory capacity: The agent excludes Ad Space Capacity and Ad Space Capacity Allocation setup tasks that the Ad Inventory Calendar workflow handles.
- Ad-Server executability: The agent excludes the `AdServer.AdServerProperties` JSON population. Products are sellable and discoverable via the picker.
- Bundle composition: The agent excludes cross-vertical bundles and bundle composition testing.
- Day part and program scope: Applies to fixed programs, such as evening news or drive show.
- Dependency scans: Operates as a greenfield setup flow without Day-2 dependency or where-used scanning.
- End-to-end sales pipeline: Confirms only the product discovery and placement on media plans. The setup doesn't support the complete sale-to-order pipelines.