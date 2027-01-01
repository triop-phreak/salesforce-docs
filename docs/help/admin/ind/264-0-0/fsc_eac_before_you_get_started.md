---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8efa9444e59fa6c769ecaf1abbcb08e58a95be2fb0f4ef6dd2fa8bbca37d3e25
title: Before You Get Started
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_before_you_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_before_you_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51e26d6ada049a630a44e96848bb740e4e0d4305e265777972c37fde243bfa54
description: Make sure that Einstein Activity Capture is set up in Salesforce and that you understand how it works with events. Also, review how to set up and work with interaction summaries.
products:
  - Financial Services
release: "264"
---
# Before You Get Started

Make sure that Einstein Activity Capture is set up in Salesforce and that you understand how it works with events. Also, review how to set up and work with interaction summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> and Einstein Activity Capture are enabled.</td></tr></tbody></table>

Before you get started, we recommend these resources.

- [Einstein Activity Capture Basics](https://help.salesforce.com/s/articleView?id=sales.aac_basics.htm&type=5&language=en_US)
- [Einstein Activity Capture Considerations](https://help.salesforce.com/s/articleView?id=sales.aac_setup_things_to_know.htm&type=5&language=en_US)
- [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US)
- [Events and Einstein and Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&type=5&language=en_US)
- [Enable and Configure Interaction Summaries](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_enable_config_interaction_summaries.htm)
- [Work with Interaction Summaries](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_work_with_interaction_summaries.htm)

Einstein Activity Capture supports syncing events and syncing events as interactions with the following differences:

  
| Feature | Syncing Events | Syncing Interactions |
| --- | --- | --- |
| Sync direction | Bi-directional | Unidirectional |
| Recurring Event Sync | Supported | Not supported |
| Activity Metrics | Supported | Not supported |
| Activity Timeline | Supported | Not supported |
| Activity Dashboard | Supported | Not supported |
| External Organizer Meeting Sync | Supported | Supported |