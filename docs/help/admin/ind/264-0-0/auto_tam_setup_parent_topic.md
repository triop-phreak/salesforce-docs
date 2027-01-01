---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec8912d757213f4922fce5f45ecd9591f4e9963ec5bab2b5a50d8c8b88939ccf
title: Set Up Appraisal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_setup_parent_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_parent_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7538cb8a47c9dae5eb8823b67a2e8dc645296f4c67fe43b863ece61cea97ec3a
description: Set up and configure features for the appraisal management of vehicles for customers and prospects. Set up the simple guided flow for appraisals and appraisal items by configuring make and model, trim, mileage, add-ons, and condition of vehicles. Configure market sources that can fetch accurate vehicle valuations based on attributes and customer requested values. Help sales reps and dealers manage, review, and track appraisals. Configure Omniscripts, Flexcards, Integration Procedures, and Data Mappers to support the end-to-end appraisal process.
products:
  - Automotive
release: "264"
---
# Set Up Appraisal Management

Set up and configure features for the appraisal management of vehicles for customers and prospects. Set up the simple guided flow for appraisals and appraisal items by configuring make and model, trim, mileage, add-ons, and condition of vehicles. Configure market sources that can fetch accurate vehicle valuations based on attributes and customer requested values. Help sales reps and dealers manage, review, and track appraisals. Configure Omniscripts, Flexcards, Integration Procedures, and Data Mappers to support the end-to-end appraisal process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Permissions and Features for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_permissions_features.htm&release=264.0.0&type=5)**  
    Review the features that you must enable and the permissions you must assign to use Appraisal Management.
- **[Set Up the Make and Model of Vehicles for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_make_model.htm&release=264.0.0&type=5)**  
    Help sales agents capture basic vehicle details for appraisal by configuring attributes such as Model Year, Make Name, Model Name, and Trim in the Appraisal Item object. Use the YearMakeModelTrimMap integration procedure to map these values for a vehicle. Based on this map, the relationship between these attributes is fetched in the Appraisal Flow Omniscript.
- **[Set Up Appraisal Valuation Sources for Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_val_source.htm&release=264.0.0&type=5)**  
    Help sales agents define the market sources to provide appraisal valuations accurately based on vehicle attributes. Use the AppraisalManagementFetchProviderInfo integration procedure to define the sources by adding source as the key and other relevant information. This source is then passed onto the AppraisalManagementGetValuationRecords integration procedure to get the valuations for appraisal records.
- **[Set Up Appraisal Item Add-Ons for Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_addons.htm&release=264.0.0&type=5)**  
    Store a list of vehicle accessories that can impact the final valuation for an appraisal. Use the AppraisalManagementFetchItemAddOnInfo integration procedure to modify or add accessories based on your business requirements. The accessories specified in this integration procedure are shown to sales reps by default when they create an appraisal item.
- **[Add the Appraisal Management Flexcards to Record Pages](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_add_flexcards.htm&release=264.0.0&type=5)**  
    Add a Flexcard to help sales reps quickly launch an appraisal from the Lead, Opportunity, Financial Account, Case, and Account pages. Add a Flexcard on the Appraisal record page that helps sales reps add granular details about an appraisal item.
- **[Custom Picklist Values for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_custom_picklist_values.htm&release=264.0.0&type=5)**  
    Configure picklist values for certain fields on the objects related to Appraisal Management to enable the simple guided appraisal flow to capture vehicle information precisely.
- **[Experience Cloud for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_exp_cloud_setup.htm&release=264.0.0&type=5)**  
    Set up and customize the Experience Cloud site to enhance the experience for customer and partner users.