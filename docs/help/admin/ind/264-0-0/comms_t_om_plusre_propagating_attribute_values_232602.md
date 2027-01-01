---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08c606f48db9d924201f46a4c9758199221d2ceb7ab0c79c9fc32e45b788a358
title: "OM Plus: Re-Propagating Attribute Values"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plusre_propagating_attribute_values_232602.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusre_propagating_attribute_values_232602.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3a769918940978e756a62beeb336bedd6534ebaf1f711c7a225b995188e7f5
description: Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Re-Propagating Attribute Values

Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.

To see steps about setting up re-propagation, see [Set Up Re-­Propagation for Attribute Values](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_repropagation_for_attribute_values_232623.htm&release=264.0.0&type=5 "Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If the re-propagate auto task is linked to multiple fulfillment request lines, OM will re-execute decomposition relationships for all these FR Lines.

Consider the scenario of a mobile line:

**Re-Propagating Attribute Values**

![Sample mobile line scenario](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_reprop_attrib_values.png)

IMSI is a critical attribute which is mandatory for an activation callout, which is linked to the Activation specification. However, the IMSI is unknown at the moment the order is submitted and decomposed. The IMSI may be known only as part of the execution of an orchestration item linked to a Logical Inventory specification item.

Decomposition relationships include all mapping rules from DR2 and DR3. As part of fulfilling this orchestration item, the IMSI populates the SIM Order line Item and there is a need to repeat the attribute propagation performed in the decomposition relationship DR 2.

- **[Set Up Re-­Propagation for Attribute Values](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_repropagation_for_attribute_values_232623.htm&release=264.0.0&type=5)**  
    Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.