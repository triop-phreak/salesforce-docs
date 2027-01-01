---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248dde15fba4dda35f47aacbaa8c8e91af23fdd93c50c6fd43fbea80d162554a
title: Set Up the Agent Analytics Engagement Dashboard (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_analytics_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e34013a56058effe11e6957236e1a43ace5e4f335a26f58e7575f8f8fe89d1b
description: The Agent Analytics Engagement dashboard works with your Engagement agent and Data 360 to provide the key metrics you need to understand and optimize your business. Both Agentforce Engagement and Data 360 must be enabled in order to set up the dashboard.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up the Agent Analytics Engagement Dashboard (Beta)

The Agent Analytics Engagement dashboard works with your Engagement agent and Data 360 to provide the key metrics you need to understand and optimize your business. Both Agentforce Engagement and Data 360 must be enabled in order to set up the dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement and <span>Data 360</span> add-ons.</td></tr></tbody></table>

Setting up the dashboard includes these main steps:

- Configure at least one agent with the Engagement template. Setup includes creating an agent and assigning permissions to users. For detailed instructions, see [Set Up Agentforce Engagement](https://help.salesforce.com/s/articleView?id=sales.einstein_sdr_setup.htm&release=264.0.0&type=5 "Learn about the configuration steps that turn on your Engagement agent.").
- Assign specific user permissions for Data 360.
- Assign Tableau licenses to users.
- Configure data model objects to enable the dashboard metrics. This includes setting up field mappings from your Salesforce CRM data to the data model objects.
- Turn on the Agentforce Analytics Engagement dashboard.

- **[Agent Analytics Engagement Dashboard Considerations (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_considerations.htm&release=264.0.0&type=5)**  
    Learn about considerations for setting up and using the Agent Analytics Engagement dashboard.
- **[Assign Setup Permissions for Agent Analytics](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_dc_perms.htm&release=264.0.0&type=5)**  
    To enable the dashboard, assign specific permissions to Salesforce admins.
- **[Create Data Streams for Standard Data Model Objects for Agentforce Engagement (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_so_data_streams.htm&release=264.0.0&type=5)**  
    These include the User, Lead, Opportunity, and Opportunity Stage objects.
- **[Map Data From CRM Standard Object Sources to Data Model Objects (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_so_data_mapping.htm&release=264.0.0&type=5)**  
    For each standard object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.
- **[Create Data Streams for Custom Data Model Objects for Agentforce Engagement (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_co_data_streams.htm&release=264.0.0&type=5)**  
    These include the Action Cadence, Action Cadence Tracker, Action Cadence Step, and Action Cadence Step Tracker objects.
- **[Map Data From CRM Custom Object Sources to Data Model Objects (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_co_data_mapping.htm&release=264.0.0&type=5)**  
    For each custom object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.
- **[Enable the Agent Analytics Engagement Dashboard (Beta)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_enable_dashboard.htm&release=264.0.0&type=5)**  
    When you have set the required data model objects in Data 360, you can turn on the dashboard.