---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2a26b60ce49f1977ecc167c9ed04a8480342d1074260f371d2d2820918bd2e7
title: Clone and Activate Data Processing Engine Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_clone_activate_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_clone_activate_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19cd476afe70901ef2896bffbfa75e28e6beade2c904f8c2992d401ebbede297
description: Advanced Rebate and Accrual Management uses a coordinated sequence of six Data Processing Engine definitions to move, transform, and aggregate high-volume data between Salesforce Core and Data Cloud. Administrators must manually clone and activate these templates before running advanced accrual processing. Once cloned, you can customize the definition's nodes, variables, and aggregation logic to meet your business requirements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Clone and Activate Data Processing Engine Definitions

Advanced Rebate and Accrual Management uses a coordinated sequence of six Data Processing Engine definitions to move, transform, and aggregate high-volume data between Salesforce Core and Data Cloud. Administrators must manually clone and activate these templates before running advanced accrual processing. Once cloned, you can customize the definition's nodes, variables, and aggregation logic to meet your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

**Key Configuration Rules**

- Verify Process Type when cloning: The six DPEs use two different process types.
    - When cloning the Delta Calculation and Rule Processing DPEs, set the Process Type to Accruals And Payout Engine.
    - When cloning the Rule Configuration, Data Preparation, Source Generation, and Status Update DPEs, set the Process Type to Rebate and Accrual Management Advanced.
- Do Not Map to Rebate Types: Leave the Calculation Definition field on your Program Rebate Type records blank. In the Advanced engine, the six Data Processing Engine definitions run on Data Cloud as Batch Transforms rather than being triggered by a record-level Calculation Definition lookup. The DPEs are still required. Leaving this field blank simply prevents the classic record-level calculation from running.
- Run DPEs in sequence: The advanced calculation process requires running the cloned DPE templates manually, or by scheduling a flow, or via custom automation in their exact operational sequence (Advanced Rebate and Accrual Pre-Processing - Rule Configuration > Advanced Rebate and Accrual Pre-Processing - Data Preparation > Accrual and Payout Engine - Delta Calculation > Accrual and Payout Engine - Rule Processing > Advanced Rebate and Accrual Post-Processing - Source Generation > Advanced Rebate and Accrual Post-Processing - Status Update) to successfully generate and aggregate your accrual sources.

For detailed DPE configuration examples, see [Data Processing Engine (DPE) Definitions](https://help.salesforce.com/s/articleView?id=xcloud.rebates_adv_dpe_example.htm&type=5&language=en_US)