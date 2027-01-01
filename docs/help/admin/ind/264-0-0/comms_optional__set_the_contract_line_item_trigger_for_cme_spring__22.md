---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7a1a3d92699013d1577b608bf681a1da2590e79eff5462daaa862df1c1f6e54
title: "Optional: Set the Contract Line Item Trigger for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__set_the_contract_line_item_trigger_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_the_contract_line_item_trigger_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ffab41ba4ba75e5bb5e3b27ea4266209f7e56a66e442aec2184e9e95a80adac
description: If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: Set the Contract Line Item Trigger for CME Spring '22

If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.

1. From Setup, in the **Quick Find** box, type **Custom Settings**.
2. Click **T**, find **Trigger Setup**, and click **Manage**.
    
    If the ContractLineItem.EnableTrigger isn't listed, it's off by default.
3. To create the trigger if it isn't listed, click **New** and type ContractLineItem.EnableTrigger in the **Name** field.
    
    If the trigger is listed, click **Edit** next to the name.
4. Select or deselect the **Trigger On** check box.
5. Click **Save**.