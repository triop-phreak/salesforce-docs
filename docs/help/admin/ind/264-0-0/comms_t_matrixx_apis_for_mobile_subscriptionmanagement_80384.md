---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 542918c16333492a6bcedc926c61c1b46c078438deff6bec7888583c569cc60a
title: Matrixx APIs for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_matrixx_apis_for_mobile_subscriptionmanagement_80384.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_matrixx_apis_for_mobile_subscriptionmanagement_80384.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b550e26a6119b86c7a5be902ed7b967c95962bd0c0e568b339d2eadeeac459c6
description: Multiplay Subscription Management uses Matrixx Online Charging System (OCS) for mobile subscriptions. Various workflows require integration with an associated Matrixx instance using Matrixx APIs.
products:
  - Communications
release: "264"
---
# Matrixx APIs for Multiplay Subscription Management (Managed Package)

Multiplay Subscription Management uses Matrixx Online Charging System (OCS) for mobile subscriptions. Various workflows require integration with an associated Matrixx instance using Matrixx APIs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- **[MtxRequestDeviceCreate (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestdevicecreate_80389.htm&release=264.0.0&type=5)**  
    This Matrixx API creates a device in the Matrixx instance.
- **[MtxRequestDeviceModify (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestdevicemodify_80419.htm&release=264.0.0&type=5)**  
    This Matrixx API updates device in the Matrixx instance. This API is used to suspend or resume a device. This API is always called from Order Management.
- **[MtxRequestSubscriberCreate (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestsubscribercreate_80437.htm&release=264.0.0&type=5)**  
    This Matrixx API creates a subscription in the Matrixx instance.
- **[MtxRequestSubscriberPurchaseOffer (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestsubscriberpurchaseoffer_80467.htm&release=264.0.0&type=5)**  
    This Matrixx API creates a purchase bundle or offer for a subscription in the Matrixx instance. It is used for the SIM Only offer as well as for add-on offers and bundle top-ups. In the sample request shown here a bundle offer code is used.
- **[MtxRequestSubscriberRecharge (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestsubscriberrecharge_80530.htm&release=264.0.0&type=5)**  
    This Matrixx API updates the balance of a subscription in the Matrixx instance.
- **[MtxSubscriptionQuery (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxsubscriptionquery_80565.htm&release=264.0.0&type=5)**  
    This Matrixx API gets the purchases and recharge information for a subscription from the Matrixx instance.
- **[MtxSubscriptionQueryWallet (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxsubscriptionquerywallet_80588.htm&release=264.0.0&type=5)**  
    This Matrixx API gets the services usage information, such as voice, text, and data usage, for a subscription from the Matrixx instance.