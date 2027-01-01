---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d9849790c5764f2adddd91c10ab151f0446b12bf25481dd0afbe05130879019
title: Prepare Your Org for Rebate and Accrual Management Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61c657d6f4986d1d589791860ddbfcc24d5457d9312790a26724ca10a08bd8f2
description: Before you get started with Advanced Rebates and Accruals, configure your org with the required licenses, prepare your data records and set up required features.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Prepare Your Org for Rebate and Accrual Management Advanced

Before you get started with Advanced Rebates and Accruals, configure your org with the required licenses, prepare your data records and set up required features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- RebateAndAccrualsManagementAdvancedAddOn
- RebateAndAccrualMgmtAdvncdUserAddOn
- GenieDataPlatformStarter
- CdpDataSpaces (If more data spaces are needed)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note AccrualsAndPayoutEngine is included in the RebateAndAccrualsManagementAdvancedAddOn

- Platform Add-on License
    - AccrualsAndPayoutEngine-1
- Enable RebateAndAccrualMgmtAdvanced Datakit
- Assign the necessary Data Processing Engine (DPE) permissions. For more information, see [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&type=5&language=en_US)
- [Enable Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5)
- [Enable Rebate and Accrual Management Advanced feature](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_enable.htm&type=5&language=en_US)