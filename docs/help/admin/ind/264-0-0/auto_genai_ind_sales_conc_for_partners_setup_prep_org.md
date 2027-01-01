---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c53401d5d1c563fb18c477c61d2f6b658d5cc14787f0bac054ed5a68cbd2a3e
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_sales_conc_for_partners_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_sales_conc_for_partners_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1458c20b11242e5e1fe32d6e37944d2dd44f9529e17c9c6f2814486d9cf3f232
description: Before you get started with Agentforce Automotive Sales Concierge for Partners, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Automotive
release: "264"
---
# Prepare Your Org

Before you get started with Agentforce Automotive Sales Concierge for Partners, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- AutomotiveFoundationAddOn
- AutomotiveFoundationForExprcCloudAddOn
- AutomotiveSchedulerAddOn
- AutomotiveSchedulerForExprcCloudAddOn
- LightningSchedulerAddOn
- CriteriaBasedSearchFilterAddOn
- CriteriaBasedSearchFilterExpCloudAddOn
- ManufacturingPartnerLeadMgmtAddOn
- UniversalCreditMetering
- PartnerCommunity
- PartnerCommunityLogin
- SonicEmbeddedStoreBase
- EinsteinAnalyticsPlus
- DataProcessingEngine
- ProductCatalogManagementAddOn

Make sure these features are enabled.

- Setup> Feature Settings> Automotive Settings> Automotive
- Setup> Feature Settings> Automotive Generative AI
- Setup> Feature Settings> Automotive Generative AI> Automotive Service Agents
- Setup> Feature Settings> Automotive Settings> Automotive Scheduler
- Setup> Feature Settings> Appraisal Management Settings> Appraisal Management
- Setup> Feature Settings> Manufacturing> Partner Lead Management
- Setup> Feature Settings> Criteria-Based Search and Filter Settings> Criteria-Based Search and Filter
- Setup> Feature Settings> Quote Settings> Enable Quotes
- Setup> Feature Settings> Analytics> Data Pipeline> Getting Started> Data Pipeline

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. To search for products or parts for vehicles, make sure you have set up criteria-based search and filter configurations for the Dealer Product Searchable Field object. For more information, see [Set Up Dealer Search](https://help.salesforce.com/s/articleView?id=ind.auto_dealer_search_configure_parent.htm&type=5&language=en_US).
2. To search for vehicles and vehicle definitions, make sure you have set up a criteria-based search and filter configuration for the Vehicle Definition Searchable Field object. For more information, see [Set Up Vehicle Definition Search](https://help.salesforce.com/s/articleView?id=ind.auto_search_configure_veh_def_searchable_field_parent.htm&type=5&language=en_US).
3. Set up products and parts for vehicles, see [Add Components to Product Bundles in Automotive Cloud](https://help.salesforce.com/s/articleView?language=en_US&id=ind.auto_product_related_component.htm&type=5).
4. Set up Seller Product and Service Territory records with valid address values for street, city, and postal code.
5. Set up required picklist values for fields on objects for Appraisal Management from Object Manager. For examples of picklist values, see [Custom Picklist Values for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_custom_picklist_values.htm&type=5&language=en_US).
6. Set up the Appointment Scheduling for Automotive to schedule test drives and service appointments. See [Set Up Appointment Scheduling in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_scheduler_parent.htm&type=5&language=en_US).
7. Set up sharing settings for Vehicle Definition Searchable Field, Dealer Product Searchable Field, Account and Contract (Read/Write), Product, Opportunity, Operating hours, Service Appointment Read/Write), Work Type Group, Work Type, Service Resources, Service Territories.
    
    See [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US&type=5).
    
    1. In Setup, in the quick find box, search for and select **Sharing Settings**.
    2. Under Sharing Rules, click **New** for your object’s Sharing Rules.
    3. Enter the relevant details for your partner users.
    4. Save your changes.