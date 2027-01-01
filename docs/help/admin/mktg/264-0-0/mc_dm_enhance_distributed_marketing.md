---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53ede26e72ef91c9378d45c2c5f684035770ce02407d1e4bf75e633b1561dd27
title: Enhance Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_enhance_distributed_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enhance_distributed_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecbb950f4917548ae9c10b53b2b0aa7cbb76d0aa029be938ae35f099eba3472
description: Enhance Distributed Marketing functionality to fit your company’s needs. To extend the message personalization flow, create custom personalization interactions. Extend the Distributed Marketing payload to include more data for journey decisions, content personalization, and more.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enhance Distributed Marketing

Enhance Distributed Marketing functionality to fit your company’s needs. To extend the message personalization flow, create custom personalization interactions. Extend the Distributed Marketing payload to include more data for journey decisions, content personalization, and more.

- **[Add Custom Personalization Interactions](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions.htm&release=264.0.0&type=5)**  
    The Distributed Marketing personalization flow includes these interaction tabs: Edit and Send Settings. Add one or more interaction tabs for more complex use cases, such as carbon copying or sending to alternate email addresses. To extend Distributed Marketing interactions, create a custom external integration Lightning component, register it with Distributed Marketing, and name the new tab in Distributed Marketing Administration.
- **[Add Custom Personalization Interactions for Bulk Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions_for_bulk_sends.htm&release=264.0.0&type=5)**  
    You can make custom personalization interaction tabs available in the Bulk Send workflow, including Auto Send. To extend Distributed Marketing interactions, create an Apex class. Then register the new Apex class, a custom interaction Lightning component, with Distributed Marketing. Optionally, name the new tab in Distributed Marketing Administration. Custom personalization interactions can be approved individually or for all quick sends.
- **[Extend Entry Source Data](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_extend_entry_event_data.htm&release=264.0.0&type=5)**  
    Distributed Marketing includes a standard set of fields used to populate the associated journey's entry source data extension. You can add fields to the standard set to include data from contact or lead objects. When a campaign member is approved through Distributed Marketing or when a Quick Send message is sent, the values of the additional data fields for the underlying contact or lead are added to the entry source data extension in Marketing Cloud Engagement. Use this data for Marketing Cloud Engagement journey decisions, content personalization, and more.