---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ef689dfdd45e2c585a711015b7ea02a47a92ebf8c5eb557a5a9fe400b775cac
title: Reconnect Items in the Working Cart (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_reconnect_working_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_reconnect_working_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0de199f0bcf50ed7118f82acc7a99279a300253116cc01e7be1145a45745384
description: Reconnect a manually disconnected line item by using the Undo option directly within the working cart.
products:
  - Communications
release: "264"
---
# Reconnect Items in the Working Cart (Managed Package)

Reconnect a manually disconnected line item by using the Undo option directly within the working cart.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)

Important The Reconnect option (initiated using Undo in the working cart or Reconnect on the Summary tab) works only for the line items that were manually disconnected. You can't use this option to reconnect items that were automatically disconnected because of system actions such as a Move or Change Plan MACD operation.

1. To manually disconnect a line item in the working cart, click **Delete**.
    
    The Undo option appears for the line item.
2. Click **Undo**.
3. Review the confirmation message.
4. Click **Reconnect**.
    
    The line item is reconnected to the working cart, and its status changes from Disconnected to Connected.