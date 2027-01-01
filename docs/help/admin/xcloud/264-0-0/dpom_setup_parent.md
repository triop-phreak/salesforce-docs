---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e98c756f3a6feb05ac66c6cecb5f65f6bfddfceef5c82eda11d43bbc607a5d1
title: Set Up Distributor Purchase Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fe82b9b26abb5881def38eb98d449f03f76436c1ddd0a26d75a42fec8f69e93
description: To get started, an administrator must enable the Purchase Order Management feature and configure specific permissions.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Set Up Distributor Purchase Order Management

To get started, an administrator must enable the Purchase Order Management feature and configure specific permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

- **[Enable Features for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_enable_features.htm&release=264.0.0&type=5)**  
    Turn on the features that Distributor Purchase Order Management depends on, and assign permission sets to your users.
- **[Configure Experience Cloud for Partners](https://help.salesforce.com/s/articleView?id=xcloud.dpom_configure_experience_cloud.htm&release=264.0.0&type=5)**  
    Configure Experience Cloud to collaborate with external distributors and partners.
- **[Set Up Account-Account Relationships](https://help.salesforce.com/s/articleView?id=xcloud.dpom_account_relationships.htm&release=264.0.0&type=5)**  
    To model relationships between distributors, suppliers, and internal business units, configure account-account relationships. These relationships define how accounts interact within the purchase order lifecycle, enable controlled access to Purchase Orders and Goods Received Notes based on related accounts, and improve reporting by grouping connected business entities.
- **[Set Up Sales Territories](https://help.salesforce.com/s/articleView?id=xcloud.dpom_sales_territories.htm&release=264.0.0&type=5)**  
    Use Sales Territories (formerly known as Enterprise Territory Management) to model your multi-tier distribution network hierarchy and control visibility of Purchase Orders and Goods Received Notes across distributors and subdistributors.
- **[Set Up Stage Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_stage_management.htm&release=264.0.0&type=5)**  
    Manage the life cycle of your purchase order using Stage Management by defining structured stages, enforcing transition rules, and automating process flows.
- **[Set Up Purchase Order Sequencing](https://help.salesforce.com/s/articleView?id=xcloud.dpom_po_sequencing.htm&release=264.0.0&type=5)**  
    Configure the Sequence Service to automatically assign unique, standardized identifiers to Purchase Orders. This configuration ensures consistent numbering across different business contexts, such as supplier and distributor management, and automatically recovers numbers from failed transactions.