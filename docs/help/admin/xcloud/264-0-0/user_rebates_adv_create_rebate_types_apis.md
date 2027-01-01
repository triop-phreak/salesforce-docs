---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73197a2a00f6a4951ac60cf75ff0512ca1e460d98b40f313de9b4e8e79780b89
title: Create Rebate Types with APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_rebate_types_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72e3944a5ee7aaa15ddc1ba807989175c814d4fdfb3e9bfb0faf96329f29c5d5
description: You can create program rebate types for migration and integration purposes by using APIs that are available with Rebate and Accrual Management Advanced. However, to define the eligibility criteria for rebate types that are created by using APIs, ensure that you complete these additional steps.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Rebate Types with APIs

You can create program rebate types for migration and integration purposes by using APIs that are available with Rebate and Accrual Management Advanced. However, to define the eligibility criteria for rebate types that are created by using APIs, ensure that you complete these additional steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

1. Create the eligibility for the program rebate type in the ProgramRebateTypeFilter object in this format: FilterField,Operator,ProgramRebateTypeId,Value,Sequence. For example, ProductId,Equals,0hvB00000008OOJIA2,01tB0000000gMmuIAE,3
    - FilterField - API name of the field that's used as a parameter to filter journal records.
    - Operator - Operator that decides how the records are filtered.
    - ProgramRebateTypeId - ID of the program rebate type record.
    - Value - Value based on which records are filtered. It could either be an actual ID, text, or picklist value depending on the field type in the transaction journal.
    - Sequence - Unique number to specify the sequence of the filters that you added to that program rebate type.
2. After you create the ProgramRebateTypeFilter records, update the ProgramRebateType object with these values. FilterAction,FilterLogic,Id. For example, "AnyConditionMet","1 OR 2",0hvB00000008OOJIA2 Where:
    - FilterAction - Its valid values are AnyConditionMet, AllConditionMet, NoConditionMet, or CustomLogic.
    - FilterLogic - Filter logic is based on the added filters and their sequence number. For example, 1 OR 2 OR 3, 1 OR 2, 1, or (1 OR 2) AND 3.
    - Id - ID of the program rebate type record.