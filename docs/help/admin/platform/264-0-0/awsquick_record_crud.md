---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a416b7042ca8ee6b2280778f2d66dfddc9250e11f594692c5a10658078ff7c
title: How Record Creation and Updates Work in Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_record_crud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_record_crud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07c023ff735f64da09222d31b534763067fe405365e53864c2989787998b2652
description: Create and update records in AWS Quick for many standard objects and all custom objects that use page layouts or Dynamic Forms.
products:
  - Platform
release: "264"
---
# How Record Creation and Updates Work in Salesforce in AWS Quick (Beta)

Create and update records in AWS Quick for many standard objects and all custom objects that use page layouts or Dynamic Forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

- Depending on your settings, AWS Quick proposes the change, asks you to confirm, makes the change, and then checks that the change was saved.
- Your Salesforce permissions, sharing settings, and field-level security determine which records and fields you can change. Validation rules and required fields also apply.

Salesforce in AWS Quick supports metadata-driven agent UI when validating record create and update on Salesforce objects. For more details, see [Metadata-Driven Agent UI in Headless Experiences](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&language=en_US).