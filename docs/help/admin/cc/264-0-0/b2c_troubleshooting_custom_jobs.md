---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 466af4479fc71f51d51e5124b4b5804e22f927c3a187291adbbea0664568e885
title: Job Alerts for B2C Commerce Custom Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshooting_custom_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_custom_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67386a8b38ab2e0a4c433a6bf4903e5151a296952ebeaae8343c347b3f53ff2f
description: Job alerts are Business Manager warnings that a custom job can slow the storefront or export orders out of sync. An alert applies to a job you create, not to one job step.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Job Alerts for B2C Commerce Custom Jobs

Job alerts are Business Manager warnings that a custom job can slow the storefront or export orders out of sync. An alert applies to a job you create, not to one job step.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These alerts appear in the Alerts section of the Business Manager homepage and in the header. Click the bell icon in the upper-right corner, and then select **Show All**. Select the alert to open Jobs.

Before you can set job alerts, create the job and add its flows and steps. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.") and [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").

## B2C Commerce One Order per Transaction

A custom job can change only one order per transaction, or scalability issues can occur. Review your custom jobs. Review the source code in your custom job script to make sure that the custom job changes only one order per transaction.

Example: Your code modifies multiple orders in a transaction.

```javascript
var order1 = OrderMgr.getOrder(parameters.orderNo1 ); 
var order2 = OrderMgr.getOrder(parameters.orderNo2 ); 
Transaction.wrap(function() { 
   order1.setExternalOrderText(aValueToBeSet);
   order2.setExternalOrderText(aValueToBeSet); 
});
```

Change your code to only modify one order per transaction.

```javascript
var order1 = OrderMgr.getOrder(parameters.orderNo1 ); 
var order2 = OrderMgr.getOrder(parameters.orderNo2 ); 
Transaction.wrap(function() { 
   order1.setExternalOrderText(aValueToBeSet); 
});
Transaction.wrap(function() {
   order2.setExternalOrderText(aValueToBeSet); 
});
```

Small transactions on the order object reduce the internal locking time and increase throughput for the order data structures. This approach improves performance and scaling in your storefront. Potential optimistic locking exceptions are reduced to a single order. The shorter internal locking time reduces the likelihood of running into optimistic locking issues.

## B2C Commerce Order Export Alert

In B2C Commerce, this alert means order export data can be out of sync or exported twice because another process changed the order.

Alert: Because of concurrent modification by another process, order export data can be out of sync or exported twice.

Review your log messages and order export process to see if another process is modifying the order. To minimize the risk of another process modifying orders during export, delay order exports. For more information, see [Delay Order Exports for B2C Stores](https://help.salesforce.com/s/articleView?id=cc.b2c_delaying_orders.htm&type=5&language=en_US).

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [Edit Alert Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_alert_settings.htm&release=264.0.0&type=5 "An individual user can change the priority of an alert or prevent it from appearing on their homepage or header. These changes affect only the notifications for that user.")
- [Create Custom Job Step Types](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html)
- [Job Step ExportOrders](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/jobstepapi/html/api/jobstep.ExportOrders.html)