---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49693294910508e0c83da9dd7624ac4a10ced3068deeb88ae31e0f6a0aa6a1e5
title: Configure the Point of No Return (PONR)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_the_point_of_no_returnponr__234415.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_the_point_of_no_returnponr__234415.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27eb973364d811765859442becdb7e552e7acfb1e697890d628ed140bcfb6958
description: As a fulfillment designer, you can set an order item to be a point-of-no-return (PONR). Once an item has reached the PONR, it can't be canceled or otherwise amended unless you've selected the Force Supplementals option for that order, which is available in the Spring '22 release.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure the Point of No Return (PONR)

As a fulfillment designer, you can set an order item to be a point-of-no-return (PONR). Once an item has reached the PONR, it can't be canceled or otherwise amended unless you've selected the **Force Supplementals** option for that order, which is available in the Spring '22 release.

When an orchestration item is marked as PONR, it displays a "No U-Turn" icon in an orchestration plan:

![An orchestration item showing the No U-Turn symbol that is applied to items marked as Point of No Return.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ponr_symbol.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

An orchestration item reaches the PONR when it enters one of the following states:

- Completed
- Running
- Failed
- Fatally Failed

To tag an item as a point of no return, follow the instructions below:

1. Click the Orchestration Plan Definition tab and select an Orchestration Plan Definition. The page for that Orchestration Plan Definition appears.
2. Click an Orchestration Item Definition. The page for that Orchestration Item Definition appears.
3. Click the **Point Of No Return** check box.
    
    ![The Orchestration Item Definition window with the Point Of No Return option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cfg_ponr2.png)
    
    When using the Assetize or AssetizeOrderItem item implementation within and orchestration plan, do one of the following:
    
    - Activate Point Of No Return to disallow cancellation after the assetization task is complete, because there is no out of box solution to un-assetize.
    - Contact Vlocity to implement an un-assetize orchestration item. This item will be in the rollback sub-process for the Assetize and AssetizeOrderItem implementations.
    
    Order Management proactively notifies CPQ that the PONR has been reached, and provides an API that allows any upstream system to query Order Management for the PONR status of an order. If no PONR is defined, then once the order is assetized, it cannot be canceled.
    
    A cancel request is submitted to each orchestration item in reverse order of initial execution.
    
    - If all the Order Items are frozen, there is no rollback creation.
    - If Cancel Order is accepted, the rollback plan is generated.

- **[Rules for How Point of No Return (PONR) Propagates through a Decomposition Plan](https://help.salesforce.com/s/articleView?id=ind.comms_t_rules_for_how_point_of_no_returnponrpropagates_through_a_decompositionplan_234475.htm&release=264.0.0&type=5)**  
    This topic provides an overview of how the PONR feature works in a decomposition plan.