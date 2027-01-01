---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b768b7f204b23e05dd2d03484f467feef6a6b32f2f3ab0152ec7176b62565f6
title: Set Up Outbound Dialer for Collections and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_setup_outbound_dialer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_setup_outbound_dialer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abd4f19b895a340ff499ca2173ddb56b54021b23868ecd28f477b9b8ae50b6bd
description: Automate outreach to delinquent borrowers by setting up the Outbound Dialer for Collections. Configure Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), and use the prebuilt Data Processing Engine definition to create actionable lists of overdue collections. Then, clone and customize the prebuilt flows that manage the end-to-end outbound calling process, from initiating campaign calls to tracking rep status upon call completion.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Outbound Dialer for Collections and Recovery

Automate outreach to delinquent borrowers by setting up the Outbound Dialer for Collections. Configure Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), and use the prebuilt Data Processing Engine definition to create actionable lists of overdue collections. Then, clone and customize the prebuilt flows that manage the end-to-end outbound calling process, from initiating campaign calls to tracking rep status upon call completion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

- **[Set Up Salesforce Voice with Amazon Connect](https://help.salesforce.com/s/articleView?id=ind.collections_setup_service_cloud_voice_amazon_connect.htm&release=264.0.0&type=5)**  
    Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect) integrates Amazon's cloud contact center directly into the Service Cloud Console. This creates a unified rep workspace that combines phone, digital channels, and customer data, and prevents Collections reps from switching between separate phone systems and the Salesforce app. Turn On Salesforce Voice with Amazon Connect, set up contact center, update root-email address, turn on Service Setup Assistant, configure Omni-Channel unified routing and after conversation work time.
- **[Turn on Features to Set Up Outbound Dialer for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_enable_outbound_dialer.htm&release=264.0.0&type=5)**  
    To set up outbound dialer integration for Collections, turn on Collections Outbound Dialer, Data Pipelines, and Actionable Segmentation.
- **[Run Prebuilt Data Processing Engine Definition for Collections Outbound Dialer](https://help.salesforce.com/s/articleView?id=ind.collections_run_dpe_outbound_dialer.htm&release=264.0.0&type=5)**  
    Clone, customize, and run the prebuilt Data Processing Engine definition, Filter Collection Plans by Overdue Amount. After this definition is run successfully, use this definition to create an actionable list of delinquent collections.
- **[Create an Actionable List Definition by Using Predefined Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.collections_setup_actionable_segmentation.htm&release=264.0.0&type=5)**  
    Use the prebuilt Data Processing Engine definition to create an actionable list definition that helps you create a dataset of delinquent collections and associated accounts. You can use this dataset to create an actionable list of delinquent borrowers to get started with the outreach activity.
- **[Customize Prebuilt Flows for Outbound Collections Dialer](https://help.salesforce.com/s/articleView?id=ind.collections_customize_flows_outbound_calls.htm&release=264.0.0&type=5)**  
    Clone and customize the prebuilt flows to determine how your collections campaign calculates representative availability, updates call details, and routes voice calls. These prebuilt flows manage the end-to-end outbound calling process, from initiating campaign calls to tracking rep status upon call completion.