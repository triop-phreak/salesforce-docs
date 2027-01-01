---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96f701196ff30168d5c740032cdece6b47ff460e8cf02ccf2cbd5dae75e9d7c
title: "Optional: Set the Contract Line Item Trigger for HINS Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalset_the_contract_line_item_trigger_for_hins_winter22_360652.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_the_contract_line_item_trigger_for_hins_winter22_360652.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c93f4755d9bcb12e0980b1f244cfb07f8eac4a3beb3c1d92d0938e43078be857
description: If the contract line item trigger is off, contract line items can have different Start date and End date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set the Contract Line Item Trigger for HINS Winter '22

If the contract line item trigger is off, contract line items can have different Start date and End date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.

1. From Setup, in the **Quick Find** box, type **Custom Settings**.
2. Click **T**, find **Trigger Setup**, and click **Manage**.
    
    If the ContractLineItem.EnableTrigger isn't listed, it's off by default.
3. To create the trigger if it isn't listed, click **New** and type ContractLineItem.EnableTrigger in the **Name** field.
    
    If the trigger is listed, click **Edit** next to the name.
4. Select or deselect the **Trigger On** check box.
5. Click **Save**.