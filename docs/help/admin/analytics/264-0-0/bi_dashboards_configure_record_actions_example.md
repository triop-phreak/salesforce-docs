---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcac2670ca8571bfe835795405d2fd5a7d821d727098214b1481fe0ccb37a652
title: Record Actions Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_configure_record_actions_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_record_actions_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a07857be4d24746229e5952a0c01c9856f2c43540ea0777d3295a532e5fda20
description: Each week, opportunity owners analyze their opportunities using a CRM Analytics dashboard. Sometimes, they must update an opportunity. To help them perform the update without going back and forth between CRM Analytics and Sales Cloud, you decide to set up CRM Analytics actions. To let CRM Analytics dashboard viewers update an opportunity record from CRM Analytics, you add the Update Opportunity action to the Opportunity Name field in a CRM Analytics dataset. The first step is to set up the action in Salesforce and then add the action to the CRM Analytics dataset field.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Record Actions Example

Each week, opportunity owners analyze their opportunities using a CRM Analytics dashboard. Sometimes, they must update an opportunity. To help them perform the update without going back and forth between CRM Analytics and Sales Cloud, you decide to set up CRM Analytics actions. To let CRM Analytics dashboard viewers update an opportunity record from CRM Analytics, you add the Update Opportunity action to the Opportunity Name field in a CRM Analytics dataset. The first step is to set up the action in Salesforce and then add the action to the CRM Analytics dataset field.

To implement this record-level action, perform the following tasks.

1. **[Create the Salesforce Action and Add It to an Object](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_add_action_to_object.htm&release=264.0.0&type=5)**  
    This example adds the predefined Update a Record action to the Opportunities object.
2. **[Apply the Action to the Object’s Page Layout](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_apply_action_to_page_layout.htm&release=264.0.0&type=5)**  
    Add the action to the page layout for the object. Users whose profiles are assigned to that layout can see the action in Salesforce. Page layouts control the layout and organization of content, including custom actions, on record detail pages. Each record detail page can have multiple page layouts to give different users a unique experience.
3. **[Add the Action to the CRM Analytics Dataset Field](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_link_wave_field_to_opportunity_record.htm&release=264.0.0&type=5)**  
    When you add the Update Opportunity action to the Opportunity Name field in the Opportunities dataset, you specify which dimension shows the action menu. You also specify the dataset field that contains the Salesforce record ID. The ID identifies both the Salesforce object and the record.