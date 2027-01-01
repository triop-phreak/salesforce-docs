---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3517572ea6ce7dd7fbbd2a80e74d19456ac334f5255576fc975cd8e20d5887e3
title: Incorporate Multirecipient Functionality in the Assetize Order Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_incorporate_multirecipient_functionality_in_the_assetize_order_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_incorporate_multirecipient_functionality_in_the_assetize_order_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09d20acad7aa5e94765c0ae48d4c999522ed85ee82e807e9d0db8d3b93c697b0
description: Salesforce provides the pre-built Assetize Order flow to streamline the conversion of orders into assets. To create service accounts from OrderItemRecipient in Revenue Cloud for Communications, add Create Service Accounts for Order (createOrderServiceAccount)​ ​invocable action as a step.
products:
  - Communications
release: "264"
---
# Incorporate Multirecipient Functionality in the Assetize Order Flow

Salesforce provides the pre-built Assetize Order flow to streamline the conversion of orders into assets. To create service accounts from OrderItemRecipient in Revenue Cloud for Communications, add Create Service Accounts for Order (createOrderServiceAccount)​ ​invocable action as a step.

Enter Create Service Accounts for Order Action for label and Create\_Service\_Accounts\_for\_Order\_Action for API name. Select **Prior Values of Triggering Order** > **Order ID** for the order ID. Save and activate your flow.

For information on how to modify flows, see [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&language=en_US&type=5).

![The Create Service Account for Order invocable action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/flow_invocable_action_create_service_account_for_order.jpg)