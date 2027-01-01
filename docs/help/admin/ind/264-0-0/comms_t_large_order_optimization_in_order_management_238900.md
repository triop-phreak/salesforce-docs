---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1079340146145ee9f8c4d6d47c0a6db1b60d49592dc8f305464a623e148701d1
title: Large Order Optimization in Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_large_order_optimization_in_order_management_238900.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_large_order_optimization_in_order_management_238900.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb3bc21c5d5c2e7c58dc6f3e053f20d94a0e4ef384823a7b373cfc2ef8754bb5
description: If your org handles mostly large business to business orders with long process lifetimes, you can take some steps to optimize Order Management for those orders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Large Order Optimization in Order Management

If your org handles mostly large business to business orders with long process lifetimes, you can take some steps to optimize Order Management for those orders.

By default, Industries Order Management is ready to handle business to customer (B2C) orders, as well as many business to business (B2B) orders. But the default setup requires a little tweaking to support large B2B orders and their associated longer process lifetimes. This page explains the behavior behind two of those tweaks, and gives links to the steps to implement them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If your org handles mostly B2C orders with fast processes, then don't make this change. If you're not getting errors, then stick with the default.

## Large Order Submission

By default, when an order is submitted, OM processes decomposition and orchestration plan composition at the same time, which results in a fast process time. But for large, complex orders, OM sometimes hits certain platform governor limits, and the decomposition or orchestration plan composition fails to get processed.

The solution is to handle those process (decomposition and orchestration plan composition) in a queue, rather than all at once. By changing a custom setting (set **OrderSubmitMode** to **Queueing**), you can have OM process decomposition first, and then the orchestration plan composition second. This "asynchronous" processing comes with higher limits, so results in fewer errors.

Change **OrderSubmitMode** to **Queueing:** [OM Standard: Optimize Large Order Submission with OrderSubmitMode](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_submission_with_ordersubmitmode_238943.htm&release=264.0.0&type=5 "If large orders are failing when submitted, a possible solution is to change the OrderSubmitMode custom setting from Synchronous to Queueing.")

## Monitor Large Orders

To monitor an orders' progress, do any of the following things:

- Check the order's **Fulfillment Status** field. For details about relevant statuses for large orders, see: [Order Fulfillment Status When OrderSubmitMode is Set to Queueing](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_fulfillment_status_when_ordersubmitmode_is_set_to_queuing_238998.htm&release=264.0.0&type=5 "As an order progresses, the Fulfillment Status field updates to let you know what's happening. The values that appear in that field depend on how your org is set up. This page is for orgs that have the OrderSubmitMode custom setting set to Queueing.")
- Check the order's **Processing Log** field. If this field doesn't appear on your layout, you can add it. See [Edit Page Layouts for Custom Objects](https://help.salesforce.com/s/articleview?id=sf.accessing_layout_custom.htm&type=5)
- Check the Apex jobs for jobs with the name **XOMOrderEventProcessor**. From the Setup **Quick Find** box, type Apex Jobs, then click **Apex Jobs**.

## Large Order Decomposition View

By default, the decomposition view for an order is processed all at once. That is, OM queries the entire order at once, and then shows its decomposition. But for large orders, doing it that way sometimes generates errors.

The solution is to query the order by root item, and to show the decomposition for each root order item, one at a time. By changing a custom setting (set the **OMOrderViewLoadingMode** custom setting to **ByRootOrderItem**), you set the view decomposition page to load by root order item, rather than all at once.

See [OM Standard: Optimize Large Order Decomposition with OM](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_decomposition_withomorderviewloadingmode_239048.htm&release=264.0.0&type=5 "The view decomposition page can sometimes fail to load for large orders, because the page tries to load all the data at once. You can set a custom setting to load the view one root order at a time, which minimizes those failures.")

- **[OM Standard: Optimize Large Order Submission with OrderSubmitMode](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_submission_with_ordersubmitmode_238943.htm&release=264.0.0&type=5)**  
    If large orders are failing when submitted, a possible solution is to change the **OrderSubmitMode** custom setting from **Synchronous** to **Queueing**.
- **[Order Fulfillment Status When OrderSubmitMode is Set to Queueing](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_fulfillment_status_when_ordersubmitmode_is_set_to_queuing_238998.htm&release=264.0.0&type=5)**  
    As an order progresses, the **Fulfillment Status** field updates to let you know what's happening. The values that appear in that field depend on how your org is set up. This page is for orgs that have the **OrderSubmitMode** custom setting set to **Queueing**.
- **[OM Standard: Optimize Large Order Decomposition with OMOrderViewLoadingMode](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_decomposition_withomorderviewloadingmode_239048.htm&release=264.0.0&type=5)**  
    The view decomposition page can sometimes fail to load for large orders, because the page tries to load all the data at once. You can set a custom setting to load the view one root order at a time, which minimizes those failures.