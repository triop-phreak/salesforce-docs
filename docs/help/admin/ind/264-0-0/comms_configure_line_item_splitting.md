---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d1328560df7236186c537784d9d44efffe48c5621843b57790f9a41e8a0a663
title: Configure Line Item Splitting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_line_item_splitting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_line_item_splitting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3207e1e1f286888d7381889dd5bff2612dec8137a09e8a306d56da2645d5ee3
description: You can split line items in Power Update. The StrictSplitModeEnabled setting controls how items can be split.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Line Item Splitting

You can split line items in Power Update. The StrictSplitModeEnabled setting controls how items can be split.

To configure how items are split:

1. On the Vlocity CMT Administration tab, click **CPQ Configuration Setup**.
2. In the StrictSplitModeEnabled row, click the **Action** icon ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
3. In the **Value** box, enter one of the following options:
    
    - If the value is true, Power Update checks to ensure that the total quantity of all of the split line items add up to the original item quantity.
    - If the value is false, the total quality of the split line items need not match the original quantity.
    
    For example, if you originally had two iPhones as one line item, if the StrictSplitModeEnabled setting is true, you can split the iPhones into two line items, no more, no less. However, if the StrictSplitModeEnabled setting is false, you can split the iPhones into as many line items as you wish.
4. Click **Save**.
5. You can also configure how items are split using the StrictSplitModeEnabled custom setting:
    1. From Setup, in the **Quick Find** box, enter Custom Settings.
    2. Click **Custom Settings**.
    3. Next to CPQ Configuration Setup, click **Manage**.
    4. Next to StrictSplitModeEnabled, click **Edit**.
    5. In the **Setup Value** field, enter false or true.
        
        - If the value is true, Power Update checks to ensure that the total quantity of all of the split line items add up to the original item quantity.
        - If the value is false, the total quality of the split line items need not match the original quantity.
        - For example, if you originally had two iPhones as one line item, if the StrictSplitModeEnabled setting is true, you can split the iPhones into two line items, no more, no less. However, if the StrictSplitModeEnabled setting is false, you can split the iPhones into as many line items as you wish.
    6. Click **Save**.