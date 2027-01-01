---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c51de88543df99b667e0ddca33175d16ab3d7078170388ad5bef541591be19f
title: Configure Offline Returns for CMS and Adyen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_offline_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0767110b0e5e4454326d6c461e8881723e7a5bcdfec77525a97038c87bbba7a
description: Enable returns and exchanges in the POS app using app configurations. Use app settings to control return reasons, supported exchanges, and determine default item selection on the refund screen. To allow unreferenced refunds and offline credit card refunds, configure Adyen with maximum offline refund amounts.
products:
  - Commerce
release: "264"
---
# Configure Offline Returns for CMS and Adyen

Enable returns and exchanges in the POS app using app configurations. Use app settings to control return reasons, supported exchanges, and determine default item selection on the refund screen. To allow unreferenced refunds and offline credit card refunds, configure Adyen with maximum offline refund amounts.

1. In CMS, go to **Store Associate** | **Returns and Exchanges**.
2. Select your desired workflow to allow returns only or allow returns and exchanges.
3. Got to **Modules** | **POS**and set the following App Config settings:
    - Return Order Search Page V2 UI (This flag has been deprecated as of April 2024)
    - Return Reasons (Ensure to set the non-deprecated reasons)
    - No items selected by default on refund screen (If you don’t want to auot-select all the items in the order for return)
    - Support Exchanges
4. Relaunch your POS app.

Contact the Adyen POS Support Team to allow unreferenced refunds, delay refund capture in Adyen, and the maximum offline refund amount.