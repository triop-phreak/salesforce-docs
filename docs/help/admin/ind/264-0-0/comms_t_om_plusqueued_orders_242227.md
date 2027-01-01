---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6624b98e6910328bcf804ab661dcb823fe566de2c47ba7741ffec3f54903682e
title: "OM Plus: Queued Orders"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plusqueued_orders_242227.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusqueued_orders_242227.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7af77f96fecf564f750d0789ed8522bf6c56be0c21573399850a264c0a2ec580
description: When orders are submitted from CPQ to Order Management Plus, they are placed in a persistent queue. If Order Management Plus is down, or a catalog synchronization is in progress, the order is held in the queue until communication is restored.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Queued Orders

When orders are submitted from CPQ to Order Management Plus, they are placed in a persistent queue. If Order Management Plus is down, or a catalog synchronization is in progress, the order is held in the queue until communication is restored.

After communication is restored, the order is then processed for fulfillment. Manual intervention is not required when attempting to submit orders to the system. To set up automatic order-submit queuing, see [Configure Automatic Order-Submit Queuing](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_automatic_order_submit_queuing_242258.htm&release=264.0.0&type=5 "When orders are submitted from CPQ to Order Management Plus, they are placed in a persistent queue. If Order Management Plus is down or a catalog synchronization is in progress, the order is held in the queue until communication is restored.").

Order-submit queuing can be achieved successfully under the following conditions:

- Order Management Plus is enabled for the org but a full catalog sync has not been performed. Orders cannot be submitted to Order Management Plus until the full sync is complete. Orders are queued until the full sync is done.
- There were changes in catalog that have not yet been synced to Order Management Plus.
- The AWS region is down.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If the submit fails due to an application error (for example, if the submit API is pointing to the wrong place), then the order is moved out of the queue and marked as Failed or Rejected.

On the Orders page, the Fulfillment Status is **Queued** and the Processing Log field stores the reason why the order was queued, for example, **Catalog changes pending or non operational**.

To cover combinations of the above scenarios, Order Management Plus tracks the version of the catalog from which the order was created. The names of Sync Delta Object records increase in numerical sequence. Therefore, Order Management Plus uses the highest Sync Delta Object index as the version of the catalog from which the order was submitted.  If there are no Sync Delta Objects in the system, then any order can be submitted as soon as Order Management Plus is available.

After a full catalog sync is completed, the org is transitioned into Operational state. In this state orders and catalog changes are passed to Order Management Plus. On the Orders page, the Fulfillment Status is **In Progress** and the Processing Log field stores the reason why the order was queued.

- **[Configure Automatic Order-Submit Queuing](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_automatic_order_submit_queuing_242258.htm&release=264.0.0&type=5)**  
    When orders are submitted from CPQ to Order Management Plus, they are placed in a persistent queue. If Order Management Plus is down or a catalog synchronization is in progress, the order is held in the queue until communication is restored.
- **[Order Object Model Components for Submitting Queued Orders](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_object_model_components_for_submitting_queued_orders_242342.htm&release=264.0.0&type=5)**  
    To track the catalog version, the order data model contains the Max Sync Delta Index field. This field is equal to the maximum index of Sync Delta Objects, if any. Otherwise, this field is empty.