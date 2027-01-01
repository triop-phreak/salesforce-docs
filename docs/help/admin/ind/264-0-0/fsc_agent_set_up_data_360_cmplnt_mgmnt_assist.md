---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7363561c505b92f7dd2ac25a119927f878fb0451aac68718854ca0b3a6e82744
title: Set Up Data 360 for Complaint Management Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_set_up_data_360_cmplnt_mgmnt_assist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_set_up_data_360_cmplnt_mgmnt_assist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de8e7f93d272a83db71af15e160f4b1234757dd394a467d54b29d04b8dfa12a7
description: Build the data foundation required for Complaint Management Assistance to search and reference historical complaint records.
products:
  - Financial Services
release: "264"
---
# Set Up Data 360 for Complaint Management Assistance

Build the data foundation required for Complaint Management Assistance to search and reference historical complaint records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

Before you begin, understand [how Data 360 powers Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=ind.data_360_complnt_mgmt_assist.htm&release=264.0.0&type=5 "Understand how Data 360 powers Complaint Management Assistance by grounding the agent in your historical complaint records.").

The data foundation relies on a continuous data stream, standardized data models, and a search index. The data kit bundle automates the creation of these components, simplifying the setup process. Together, these components form a dedicated data library that helps the agent to understand the context and intent behind past complaints. By establishing this architecture, you give the agent the exact context it requires to be a highly accurate, reliable tool for your complaint handling team.

1. [Enable Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
    
    Turn on Data 360 in Setup to activate the data pipeline infrastructure required for Complaint Management Assistance.
2. [Create a data stream for Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_starter_bundle.htm&language=en_US).
    
    To create a data stream for the Public Complaint object, the Data Lake Object (DLO), and the Data Model Object (DMO), upload the file-based Complaint\_Management\_Data\_Bundle bundle.
    
    For Spring ’26, after uploading the bundle, manually [map the Public Complaint DLO fields to the Public Complaint DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&language=en_US). Select the Public Complaint DLO as the source and map its fields to the target Public Complaint DMO.
    
    For Summer ’26 and later, the bundle handles the mapping automatically.
3. [Create a search index configuration from a data kit](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_index_config_data_kit.htm&language=en_US).
    
    Use the data kit to create a search index configuration for the Public Complaint object. The search index enables the agent to perform both keyword and semantic matches when searching historical complaint records.
4. [Create a data library for your Complaint Management Assistance agent](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&language=en_US).
    
    Create a data library of type file to connect the agent to your historical complaint data so that the agent has a reliable reference point for every complaint-related query.
5. [Assign a data library to your Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&language=en_US).
    
    Connect the configured data library to the agent so that it can answer customer queries based on the standard operating procedures you upload.