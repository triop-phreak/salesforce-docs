---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c39ca3131e16cef35bab06ebbd7abd3510da853eba9ad3e3817ccb4aecd622
title: "Optional: Set the Contract Line Item Trigger for CME Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__set_the_contract_line_item_trigger_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_the_contract_line_item_trigger_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47722a767776bd90c0eccaa556c474ceac2ba8902da4cb77f319427df51eccf1
description: If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set the Contract Line Item Trigger for CME Summer '22

If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.

1. From Setup, in the **Quick Find** box, type **Custom Settings**.
2. Click **T**, find **Trigger Setup**, and click **Manage**.
    
    If the ContractLineItem.EnableTrigger isn't listed, it's off by default.
3. To create the trigger if it isn't listed, click **New** and type ContractLineItem.EnableTrigger in the **Name** field.
    
    If the trigger is listed, click **Edit** next to the name.
4. Select or deselect the **Trigger On** check box.
5. Click **Save**.