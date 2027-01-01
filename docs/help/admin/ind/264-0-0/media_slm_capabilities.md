---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e3f4cd34ac8596c4e0a5a7b44917082493427245722c1019a70d445136917ab
title: Capabilities of Subscriber Lifecycle Management for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef10f4900a80d158e97f13b64fbd284bd711c1d2920946418de483eec7df38c0
description: Subscriber Lifecycle Management (SLM) delivers capabilities across B2B and B2C commerce to address the full spectrum of media business models. B2B features simplify complex enterprise deals by handling multi-location and multi-subscriber quoting under unified agreements. It reduces the effort required to manage large-scale media advertising and corporate subscription contracts. Headless B2C features provide API-driven subscriber journeys with built-in support for promotions, in-flight order modifications, and end-to-end lifecycle management. The feature enables streamlined experiences from acquisition through renewal.
products:
  - Media
release: "264"
---
# Capabilities of Subscriber Lifecycle Management for Media

Subscriber Lifecycle Management (SLM) delivers capabilities across B2B and B2C commerce to address the full spectrum of media business models. B2B features simplify complex enterprise deals by handling multi-location and multi-subscriber quoting under unified agreements. It reduces the effort required to manage large-scale media advertising and corporate subscription contracts. Headless B2C features provide API-driven subscriber journeys with built-in support for promotions, in-flight order modifications, and end-to-end lifecycle management. The feature enables streamlined experiences from acquisition through renewal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

B2B - Complex Media Sales:

SLM extends quoting capabilities to handle the intricate hierarchies of media advertising and corporate subscriptions.

- Multi-Location Quoting — Manage large-scale national brand and franchise deals by generating complex, multi-site quotes within a single unified agreement.
- Multi-Subscriber Quoting — Quote and manage specific terms for groups of subscribers within a larger organization, with tailored access for different departments or user tiers.

Headless B2C Commerce:

B2C capabilities reside on a headless architecture, providing full front-end flexibility to deliver smooth experiences across any device or platform.

- Browsing and Discovery APIs — Deliver personalized, context-aware product offers to anonymous visitors and logged-in members through a flexible API-first approach.
- In-Flight Order Modification — Modify or cancel orders while they’re still in flight, ensuring a smooth experience when a subscriber changes their mind mid-process.
- Promotions — Drive conversion and retention with an integrated promotions engine that supports:
    - Category-level and product-level promotions for targeting specific content types or subscription tiers.
    - Coupon code management and validation within the Checkout flow.
- Lifecycle Management — Native headless workflows for amend, renew, and cancel operations ensure a consistent experience throughout the subscriber journey.

This table summarizes the key benefits of SLM.

| Benefit | Description |
| --- | --- |
| Reduced customization | Pre-built media logic eliminates the requirement to build complex workarounds for media-specific requirements. |
| Unified data architecture | Subscriber data is structured within a single architecture, enabling consistent reporting and automation. |
| Agentic AI readiness | The structured data foundation supports future autonomous AI agents that can understand and act on subscriber data. |
| Front-end flexibility | Headless B2C architecture helps you to deliver branded experiences across any channel without platform constraints. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

Subscriber Lifecycle Management requires Salesforce Revenue Cloud as its foundation. All Revenue Cloud capabilities remain available and continue to function alongside the media-specific extensions. The B2C headless capabilities require API integration with your front-end application. No built-in UI is available for consumer-facing workflows.