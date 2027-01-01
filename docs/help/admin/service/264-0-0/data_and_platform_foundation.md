---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af575a5ab37bf877739b48055f57aa51f1d24834a59e21dfe55433048309b680
title: Data and Platform Foundation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/data_and_platform_foundation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.data_and_platform_foundation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fd0350f2c997284e424eaec32d085b4ad6b9adbc48c0a12f8f622115f1b4afb
description: Link your service data to the Data 360 environment and configure the permissions required to manage the proactive service lifecycle.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Data and Platform Foundation

Link your service data to the Data 360 environment and configure the permissions required to manage the proactive service lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

- **[Create a Data 360 Salesforce Connection](https://help.salesforce.com/s/articleView?id=service.create_a_data_360_salesforce_connection.htm&release=264.0.0&type=5)**  
    Connect Data 360 to your org to establish a secure data pipeline that unifies customer service history with real-time product activity for a complete view of the customer.
- **[Create an Ingestion API Connection](https://help.salesforce.com/s/articleView?id=service.create_an_ingestion_api_connection.htm&release=264.0.0&type=5)**  
    Configure the Ingestion API to push data from external systems into Data 360. This is used for high-volume event data, such as product telemetry or customer activities.
- **[Assign Proactive Service Permissions](https://help.salesforce.com/s/articleView?id=service.assign_proactive_service_permissions.htm&release=264.0.0&type=5)**  
    Provision required licenses and permission sets to internal administrators and Experience Cloud site users to turn on the configuration of detection rules and facilitate customers to interact with the Agentforce Service agent.
- **[Install and Deploy the Service Data Kit](https://help.salesforce.com/s/articleView?id=service.install_and_deploy_the_service_cloud_data_kit.htm&release=264.0.0&type=5)**  
    Data kits provide templates for mapping Salesforce data to the Data 360 data model. The Service data kit activates standard objects, such as Case and Account, to identify service trends. The Proactive Service kit installs the Service Campaign and Service Campaign Member Data Model Objects (DMOs) along with their required mappings. These mappings enable the system to track outreach progress and link customer segments to specific service initiatives.
- **[Create Data Streams](https://help.salesforce.com/s/articleView?id=service.create_data_streams.htm&release=264.0.0&type=5)**  
    Create data streams to pull information from your Salesforce org into Data 360 using the deployed Service bundle.
- **[Enrich Your Org with Calculated Insights](https://help.salesforce.com/s/articleView?id=service.enrich_your_org_with_calculated_insights.htm&release=264.0.0&type=5)**  
    Create metrics like customer health scores or usage averages to find complex service needs. Send these values to Salesforce records so agents can see them in real time.
- **[Install and Enable Proactive Service Intelligence](https://help.salesforce.com/s/articleView?id=service.install_and_enable_proactive_service_intelligence.htm&release=264.0.0&type=5)**  
    Activate the core Proactive Service application to enable the centralized setup interface and the analytical dashboards used to monitor campaign performance.