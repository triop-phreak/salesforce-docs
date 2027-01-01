---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e69d5f979e5c62110f313e21911c1405a5d857911f3241853e5ab12f95db0b7
title: Top Up Cash Balance (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_top_up_cash_balance_68542.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_top_up_cash_balance_68542.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f6d228df3b72b973407cc8b75e7d99a6aa4509a713d58be6ed75852aa203a18
description: This workflow enables agents to increase the cash balance available to a subscriber. A subscriber can top up the balance for their own subscription or for another subscription. A top-up amount of USD 10 or USD 20 is available by default.
products:
  - Communications
release: "264"
---
# Top Up Cash Balance (Managed Package)

This workflow enables agents to increase the cash balance available to a subscriber. A subscriber can top up the balance for their own subscription or for another subscription. A top-up amount of USD 10 or USD 20 is available by default.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The following diagram shows the product structure for the Top-up with Voucher process. After an agent selects a subscription, its eligibility is confirmed, and they enter the voucher code. After the code is validated, the amount is sent to the online charging system (OCS), the subscription balance is updated, and a confirmation message is displayed.

![Top-Up Balance with a Voucher Structure Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_top-up-cash-structure.jpg)

The following diagram shows the process to top up cash balance.

![Top Up Cash Balance process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_top-up-cash-balance.png)

1. Use Interaction Launcher to verify a subscriber and start a customer interaction.
2. For the requested service, click **Cash top up**.
3. Select the requested top-up amount.
4. This workflow assumes that payment is made over IVR. If payment is successful, click **Yes** and then click **Next**.
5. The top-up details are displayed. Click **Close** to exit the workflow.