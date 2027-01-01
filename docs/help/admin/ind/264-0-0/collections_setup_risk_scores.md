---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a50a463b73cb0d9cfa4a74ce20d83a4c04db2a281efdce2d3dd5a4554961fb23
title: Set Up Tableau Next App to Predict Risk Scores for Collections and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_setup_risk_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_setup_risk_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de0e4e4242b2b9179d5091e1c2f2f3f2e5562d3963108f5b315c77ccf61be367
description: A risk score for a collection plan predicts the likelihood of a borrower not repaying their outstanding debt. It helps businesses prioritize and tailor their collection efforts. A higher risk score typically indicates a lower probability of payment, while a lower score suggests a higher likelihood of repayment. Set up Data 360, add Data Cloud Salesforce Connector permissions, install, and configure a Tableau Next app by using the prebuilt Collections Risk Scoring template configuration type in the Scoring Framework setup. Schedule the prebuilt data transform to compute risk scores on latest collection plans. Create a Copy Field Enrichment to copy the risk score from a Data 360 object to the risk score field of the Collection Plan Salesforce object.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Tableau Next App to Predict Risk Scores for Collections and Recovery

A risk score for a collection plan predicts the likelihood of a borrower not repaying their outstanding debt. It helps businesses prioritize and tailor their collection efforts. A higher risk score typically indicates a lower probability of payment, while a lower score suggests a higher likelihood of repayment. Set up Data 360, add Data Cloud Salesforce Connector permissions, install, and configure a Tableau Next app by using the prebuilt Collections Risk Scoring template configuration type in the Scoring Framework setup. Schedule the prebuilt data transform to compute risk scores on latest collection plans. Create a Copy Field Enrichment to copy the risk score from a Data 360 object to the risk score field of the Collection Plan Salesforce object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

- **[Enable Financial Account Management Standard Objects for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_enable_fsc_std_objects.htm&release=264.0.0&type=5)**  
    To use the Financial Account and related standard objects, turn on Financial Account Management Standard Objects.
- **[Get Started with Data 360 for Collections Risk Score Predictions](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_setup_datacloud.htm&release=264.0.0&type=5)**  
    Complete the prerequisites before you install and configure a Tableau Next app that is used to predict risk scores for collections.
- **[Add Data Cloud Salesforce Connector Permissions for Collections Risk Score Predictions](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_assign_connector_permissions.htm&release=264.0.0&type=5)**  
    To ingest objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
- **[Import Collections and Recovery Data into Data 360](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_upload_data.htm&release=264.0.0&type=5)**  
    You can upload Collections data from your Salesforce Org into Data 360 by creating data streams. Collections Data Kit contains the prebuilt data streams that help you set up data streams.
- **[Install and Configure the Tableau Next App for Collections Risk Score Predictions](https://help.salesforce.com/s/articleView?id=ind.collections_setup_calculate_risk_scores.htm&release=264.0.0&type=5)**  
    Use the prebuilt Scoring Framework configuration template type, Collections Risk Score to install and configure a Tableau Next app. This app creates and trains the Einstein Predictive AI model, which can predict risk scores for collections.
- **[Customize the Training and Scoring Data Transforms Used for Collections Risk Score Predictions](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_customize_data_transform.htm&release=264.0.0&type=5)**  
    Customize the assets of the Tableau Next app that are created for predicting Collections risk scores according to your business requirements.
- **[Create a Copy Field Enrichment to Copy Risk Score from Data Model Object](https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_set_up_copy_enrichment.htm&release=264.0.0&type=5)**  
    To copy risk score data from the Collection Plan Data Model Object to the risk score field in the Collection Plan Salesforce object, create a Copy Field Enrichment.