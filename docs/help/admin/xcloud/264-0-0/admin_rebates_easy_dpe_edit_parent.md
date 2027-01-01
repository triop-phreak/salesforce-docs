---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fd99f435627454bd96c8157185ffe99bfffac096fe1e9cfdbfe045cc7fbab7b
title: Simplify Data Processing Engine Edits to Group and Aggregate Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_easy_dpe_edit_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52d41a1d4da2dd18883624a38fbaa845eaf69b63f882017f7305e0262f0e7067
description: The Data Processing Engine Edits for Rebates prebuilt app helps you quickly map fields between Transaction Journal and Rebate Member Product Aggregate. Typically, you manually edit multiple nodes in a Data Processing Engine (DPE) definition to map similar fields on both objects. With this prebuilt app, you can use a point-and-click solution to map the group and aggregate fields for the Aggregate Payouts by Member with Aggregate Item Details definition. The app also helps you download the modified Data Processing Engine definition file. You can simply upload the modified file in the DPE builder to update the definition.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Simplify Data Processing Engine Edits to Group and Aggregate Data

The Data Processing Engine Edits for Rebates prebuilt app helps you quickly map fields between Transaction Journal and Rebate Member Product Aggregate. Typically, you manually edit multiple nodes in a Data Processing Engine (DPE) definition to map similar fields on both objects. With this prebuilt app, you can use a point-and-click solution to map the group and aggregate fields for the Aggregate Payouts by Member with Aggregate Item Details definition. The app also helps you download the modified Data Processing Engine definition file. You can simply upload the modified file in the DPE builder to update the definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

- **[Simple Scenario-Based Data Processing Engine Edits for Rebates](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_capabilities.htm&release=264.0.0&type=5)**  
    Use the Data Processing Engine Edits for Rebates prebuilt app to easily group and aggregate Rebate Member Product Aggregate records. You don’t need to edit a Data Processing Engine (DPE) definition and modify multiple nodes to add custom grouping and aggregation logic.
- **[Prerequisites for Using the Data Processing Engine Edits Prebuilt App](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_prereqs.htm&release=264.0.0&type=5)**  
    Review these prerequisites before you deploy and use the Data Processing Engine Edits prebuilt app.
- **[Data Processing Engine Edits Prebuilt App Node Changes](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_workflow.htm&release=264.0.0&type=5)**  
    Understand how the Data Processing Engine Edits for Rebates prebuilt app adds grouping and aggregation logic to a Data Processing Engine (DPE) definition.
- **[Install the Data Processing Engine Edits Prebuilt App](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_install.htm&release=264.0.0&type=5)**  
    Get easy access to the Data Processing Engine Edits for Rebates prebuilt app by directly installing a package in your org. You can also manually create a package in the learning org, add the app to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the learning org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.
- **[Work with the Data Processing Engine Edits Prebuilt App](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_work.htm&release=264.0.0&type=5)**  
    Use the Data Processing Engine Edits for Rebates prebuilt app to easily edit Data Processing Engine (DPE) definitions. Map custom fields between Transaction Journal and Rebate Member Product Aggregate, and download the modified DPE JSON file for the Aggregate Payouts by Member with Aggregate Item Details definition. The grouping and aggregation logic is automatically updated in the DPE definition based on the field mappings. You can upload the JSON file in the DPE builder to view the changes to an existing DPE definition in your org.
- **[Group and Aggregate Records Using the Data Processing Engine Edit App (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_example.htm&release=264.0.0&type=5)**  
    This example shows how a company uses the Simple Scenario-Based Data Processing Engine Edits for Rebates prebuilt app to group and aggregate Rebate Member Product Aggregate records.