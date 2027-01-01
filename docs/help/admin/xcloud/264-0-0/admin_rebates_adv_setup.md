---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea5bfd20b84fd0561139565b14b3a7bfee33ceed057e91e8e534aca40086fbbf
title: Set Up Rebate and Accrual Management Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b21304d2f84dbda521f829ae253f298cfc1673edea8030ffb692cd82e96b2de
description: Set up features for Rebate and Accrual Management Advanced. Enable the required features in Setup. Assign users the necessary permission sets. Set up object access, deploying required data packages, and configure the required settings for Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Rebate and Accrual Management Advanced

Set up features for Rebate and Accrual Management Advanced. Enable the required features in Setup. Assign users the necessary permission sets. Set up object access, deploying required data packages, and configure the required settings for Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Rebate and Accrual Management Advanced is available in Salesforce Go. We recommend setting up features for Rebate and Accrual Management Advanced using the Salesforce Go guided setup. This single-page experience allows you to enable required features, assign permission sets, and deploy data kits from one optimized location. To learn more about Salesforce Go, see [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US)

- **[Prepare Your Org for Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_prepare_org.htm&release=264.0.0&type=5)**  
    Before you get started with Advanced Rebates and Accruals, configure your org with the required licenses, prepare your data records and set up required features.
- **[Enable Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_enable.htm&release=264.0.0&type=5)**  
    To access Rebate and Accrual Management Advanced objects in your org, you must enable the feature in Setup.
- **[Assign Permission Sets for Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_assign_permission_sets.htm&release=264.0.0&type=5)**  
    Assign permission sets to users to give them access to objects, fields, and features for Advanced Rebate and Accrual Management and related features. Permission sets extend users' functional access beyond their user profiles but can't take access away. You can assign multiple permission sets to a user.
- **[Configure Data Cloud Connector](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_configure_data_cloud_connector.htm&release=264.0.0&type=5)**  
    To ingest rebate objects and fields into Data Cloud, update the system permissions for the Data Cloud Salesforce Connector in your Salesforce org.
- **[Deploy the Accrual and Payout Engine Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_deploy_data_kit.htm&release=264.0.0&type=5)**  
    Streamline your Data Cloud configuration by deploying the predefined Data Kit, which creates the required DLOs and DMOs for advanced calculations.
- **[Set Up an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup_experience_cloud.htm&release=264.0.0&type=5)**  
    Set up Experience Cloud to give your partners access to view rebate programs and accrual information.
- **[Populate Transaction Data in Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_populate_transaction_journals.htm&release=264.0.0&type=5)**  
    Use Transaction Journal to store transaction records for member accounts as inputs for accrual calculations. Retrieve transaction data from Salesforce objects such as Orders and from external systems.
- **[Refine Accruals with Benefit Mappings](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_refine_benefit_mappings.htm&release=264.0.0&type=5)**  
    Use benefit mappings to create benefits for a rebate program that vary by additional criteria such as product category, partner territory, member enrollment status, and industry segment. For example, a volume-based rebate type can have benefits in which the accrual amount varies by product category for the same benefit tier.
- **[Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup_approval_process.htm&release=264.0.0&type=5)**  
    Use Approval Process to automate the process of approving accrual-related records for program members. An approval process automates how records are approved in Salesforce.
- **[Configure Program Rebate Types Panel on Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_config_rebate_types_panel.htm&release=264.0.0&type=5)**  
    Add the Program Rebate Types Panel to a record page so that sales reps and account managers can view the rebate types, benefit tiers, and attainment that apply to a record, such as an order, opportunity, or account, directly in context.
- **[Enable Traceability with Data Cloud Related Lists](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_enable_traceability.htm&release=264.0.0&type=5)**  
    To view which specific output records contributed to generated Accrual Source or Payout Source records, configure Data Cloud Related List enrichments on their respective record pages.