---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb4794537be67daa00e9e56063d6892c67cbe50b55ab349b4b5b62705eac9bed
title: Configure Data Cloud Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_configure_data_cloud_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_configure_data_cloud_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ead20cd6e38f5445d7191768fc73b13367b230f43142b3d0fbe9ba95aa3c163f
description: To ingest rebate objects and fields into Data Cloud, update the system permissions for the Data Cloud Salesforce Connector in your Salesforce org.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Configure Data Cloud Connector

To ingest rebate objects and fields into Data Cloud, update the system permissions for the Data Cloud Salesforce Connector in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data Cloud.
2. From Setup, in the Quick Find box, enter Permission Sets, and then select Permission Sets.
3. Select the Data Cloud Salesforce Connector permission set.
    
    The Data Cloud Salesforce Connector permission set is available only after you connect your org to Data Cloud.
4. Enable the Use Rebate and Accrual Management Advanced and Batch Management User permissions in the Data Cloud Salesforce Connector permission set.
5. From Apps, select Object Settings.
6. Select the object that you want to ingest into Data Cloud.
7. To change the object permissions, click Edit.
8. Enable Read All, View All Records, and Edit permissions for these objects, ensuring Read Access for each field:
    - Rebate Program
    - Rebate Program Accrual Period
    - Rebate Program Member
    - Rebate Program Member Accrual
    - Rebate Program Member Accrual Adjustment
    - Rebate Program Member Payout
    - Program Rebate Type Program Rebate Type Aggregation Field
    - Program Rebate Type Accrual
    - Program Rebate Type Accrual Source
    - Program Rebate Type Benefit,
    - Program Rebate Type Payout,
    - Program Rebate Type Payout Source

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note When processing the Rebate Configuration Generation (or subsequent Rebate DPE templates) in an environment where Data Cloud was already active prior to setup, the DPE job may fail or throw data visibility/connector errors. Before running any Advanced Rebate DPE configurations, ensure that you manually verify and assign the object-level permissions to the connector profile.