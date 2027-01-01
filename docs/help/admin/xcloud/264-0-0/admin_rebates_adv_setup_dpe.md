---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7aec25833667624c9002423b8e8bbb44e9cce5a4b3471bc1ba100c0f5859221
title: Set Up Data Processing Engine (DPE) for Rebate and Accrual Management Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_setup_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4699bbb6db604f1b941620f6e298ad65057040be057c427702d2306cc2398bd2
description: Learn how a coordinated sequence of Data Processing Engine (DPE) definitions on Data Cloud calculates accruals and payouts. Clone and activate the standard definitions, execute them in exact sequential order, extend your aggregation model using custom anchors, and build automated flows to run the entire pipeline seamlessly.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Data Processing Engine (DPE) for Rebate and Accrual Management Advanced

Learn how a coordinated sequence of Data Processing Engine (DPE) definitions on Data Cloud calculates accruals and payouts. Clone and activate the standard definitions, execute them in exact sequential order, extend your aggregation model using custom anchors, and build automated flows to run the entire pipeline seamlessly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

- **[Use Data Processing Engine (DPE) for Accrual and Payout Calculations](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_manage_accrual_calculations.htm&release=264.0.0&type=5)**  
    Clone and activate Data Processing Engine definitions to calculate accruals. Rebate and Accrual Management Advanced uses a coordinated sequence of six Data Processing Engine (DPE) definitions to move and calculate data between Salesforce Core and Data Cloud.
- **[Clone and Activate Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_clone_activate_dpe.htm&release=264.0.0&type=5)**  
    Advanced Rebate and Accrual Management uses a coordinated sequence of six Data Processing Engine definitions to move, transform, and aggregate high-volume data between Salesforce Core and Data Cloud. Administrators must manually clone and activate these templates before running advanced accrual processing. Once cloned, you can customize the definition's nodes, variables, and aggregation logic to meet your business requirements.
- **[Calculate Accruals and Payouts with Data Processing Engine (DPE) Definitions (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_example.htm&release=264.0.0&type=5)**  
    This example shows how the six DPE definitions on Data Cloud process transaction data to generate calculation outputs. While this example illustrates accrual calculations for members enrolled in two rebate programs with different aggregation criteria, payouts follow the exact same processing sequence and rules.
- **[Extend Accrual Aggregation with Custom Anchors](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_custom_anchors.htm&release=264.0.0&type=5)**  
    By default, the Advanced engine aggregates accruals by Member only. The engine supports up to five aggregation anchors in total — Account, Product, and three custom anchors (Anchor1, Anchor2, Anchor3). To track liabilities by dimensions such as Region, Territory, or Channel, you must configure custom anchors. This ensures the Data Cloud engine knows how to group your transaction data for financial forecasting. This requires configuring three DPEs in your accrual calculation workflow.