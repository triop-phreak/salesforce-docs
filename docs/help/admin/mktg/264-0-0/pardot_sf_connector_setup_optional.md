---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69d90902d3b2183b66ff9fd14ed664eae59bc64219b8cdef5458aa8addfb852a
title: Best Practices for the Salesforce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_optional.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_optional.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 244d15b15546ba37a20fb56283bf0aa7f69ad38a7fcb0e903d1492843a48f78b
description: Although not critical to a successful connector setup, these references and tasks can help you make the most out of your Salesforce connector implementation.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Best Practices for the Salesforce Connector

Although not critical to a successful connector setup, these references and tasks can help you make the most out of your Salesforce connector implementation.

- **[Using Account Engagement with Clickjack Protection](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_clickjack_compatible_parent.htm&release=264.0.0&type=5)**  
    If your Salesforce org has clickjack protection enabled, the Account Engagement tab that’s installed with the Account Engagement AppExchange package is blank. To display the components in Salesforce, you can either disable clickjack protection or create a tab that is compatible with clickjack protection.
- **[Salesforce Connector Settings](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_settings_reference.htm&release=264.0.0&type=5)**  
    These settings are available when adding or editing the Salesforce connector.
- **[Automatically Merge and Delete Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_merge_delete_setting.htm&release=264.0.0&type=5)**  
    You can control how Account Engagement treats prospects when records are merged or deleted in Salesforce. Merging and deleting prospects operates differently in each system.
- **[Default Account Object Field Mapping](https://help.salesforce.com/s/articleView?id=mktg.pardot_default_account_field_mapping.htm&release=264.0.0&type=5)**  
    To facilitate syncing between systems, certain account object field mappings are created when you verify your Salesforce connector in Account Engagement. By default, Salesforce is the primary system.
- **[Default Prospect Field Mapping](https://help.salesforce.com/s/articleView?id=mktg.pardot_default_prospect_field_mapping.htm&release=264.0.0&type=5)**  
    To facilitate syncing between systems, certain prospect fields are mapped to lead or contact records when you verify your Salesforce connector in Account Engagement. In most cases, Salesforce is the primary system.
- **[Account Engagement AppExchange Package Field Definitions](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_package_fields_reference.htm&release=264.0.0&type=5)**  
    The Account Engagement (Pardot) package adds fields to your Salesforce org. You can view the Account Engagement fields by navigating to Installed Packages in Setup.
- **[Copy Account Fields to Contact Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_copy_account_fields.htm&release=264.0.0&type=5)**  
    To sync account record fields to Account Engagement, copy the fields to related contacts and trigger a sync.
- **[Manage Marketing Content in Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_salesforce.htm&release=264.0.0&type=5)**  
    In Salesforce, you can configure access to the landing pages, marketing forms, and marketing links that users create in Account Engagement. To make this content available in Salesforce, configure settings in Lightning Experience Object Manager or the Object Management Settings in Salesforce Classic.
- **[Map a Checkbox Field to a Salesforce Multi-Select Field](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_map_checkbox.htm&release=264.0.0&type=5)**  
    You can map a checkbox field from Account Engagement to a Salesforce picklist (multi-select) field. If you edit an existing Account Engagement custom field or manually enter the values, make sure that the values match exactly in both systems.
- **[Integrate Account Engagement with Salesforce Queues](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_use_queues.htm&release=264.0.0&type=5)**  
    To use Account Engagement for lead assignment without disrupting your existing workflow, integrate it with Salesforce lead queues.
- **[Set Up Send as CRM User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_send_from_crm_user.htm&release=264.0.0&type=5)**  
    You can send Account Engagement emails from any Salesforce user associated with a prospect record by creating a custom field.
- **[Pause the Salesforce Connector v2](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v2_pause_connector.htm&release=264.0.0&type=5)**  
    An Account Engagement admin can pause syncing to make configuration or data changes that could impact the data that syncs. Pausing the connector temporarily stops the flow of data until you resume syncing. It doesn’t make any permanent changes and doesn’t archive your business unit.
- **[Data Skew and Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_data_skew.htm&release=264.0.0&type=5)**  
    When a record is associated with too many other records, it’s possible to experience issues from data skew. Data skew can cause many systemic problems, such as slow processing times, syncing issues, and interruptions to activity tracking.