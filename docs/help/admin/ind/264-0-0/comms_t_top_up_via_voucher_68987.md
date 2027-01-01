---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20e9a9ab510b2fd3f3b262165603cb582967a519798a27ea8f6d913e63172031
title: Top Up Via Voucher as a Subscriber (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_top_up_via_voucher_68987.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_top_up_via_voucher_68987.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9b72f829227a3ae8caa14c18f91a952efa680b9f11d10059367c2b285fe08d
description: Prepaid subscribers can use a voucher code to top up the cash balance in their prepaid account. Subscribers can launch a top-up workflow either from their home page or from a subscription details page. When this workflow is launched from the home page and there are multiple subscriptions in the account, subscribers can select the phone number for which they want to perform the top up.
products:
  - Communications
release: "264"
---
# Top Up Via Voucher as a Subscriber (Managed Package)

Prepaid subscribers can use a voucher code to top up the cash balance in their prepaid account. Subscribers can launch a top-up workflow either from their home page or from a subscription details page. When this workflow is launched from the home page and there are multiple subscriptions in the account, subscribers can select the phone number for which they want to perform the top up.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The following diagram shows the process to top up through voucher.

![Top Up Via Voucher process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_top-up-via-voucher.png)

To top up a subscription using a voucher code:

1. On the home page, click **Voucher top up**.
2. Select the phone number for which you want to perform the top up.
3. Enter the voucher code. To test this workflow, enter any string starting with VLC.
4. Click **Next**.
    
    If a valid voucher code is entered, the cash balance is incremented.
5. Click **Back to home** to exit the workflow.