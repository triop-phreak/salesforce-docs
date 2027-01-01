---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2129d7d1eb4e05ede9e59766d44386e60b6dcb9da8c33061c30f9d880058aa3c
title: How Record Creation and Updates Work in Salesforce in Grok Bot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_record_crud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_record_crud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d13f99aca9094450c773ca832ce7bd9ece148b1e0e3c7f690da843e673d4b7
description: Create and update records in Grok Bot for many standard objects and all custom objects that use page layouts or Dynamic Forms.
products:
  - Platform
release: "264"
---
# How Record Creation and Updates Work in Salesforce in Grok Bot (Beta)

Create and update records in Grok Bot for many standard objects and all custom objects that use page layouts or Dynamic Forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

- Depending on your settings, Grok Bot proposes the change, asks you to confirm, and then makes the change.
- Your Salesforce permissions, sharing settings, and field-level security determine which records and fields you can change. Validation rules and required fields also apply.

Salesforce in Grok Bot supports metadata-driven agent UI when validating record create and update on Salesforce objects. For more details, see [Metadata-Driven Agent UI in Headless Experiences](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&language=en_US).