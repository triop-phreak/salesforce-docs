---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 507792cbbb690524f64253877ab7f43c18b806c1792082df79f9ef3f2d5f7c39
title: New Order Save Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/new_order_save_behavior_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.new_order_save_behavior_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48041415ea500b2a1318cdd6741c37bfebcf7a9fe48d2ed88991f6267e11333c
description: New Order Save Behavior allows Salesforce to run custom application logic whenever an order product update causes a change to the parent order. You can activate New Order Save Behavior in Salesforce settings.
products:
  - Sales Cloud
release: "264"
---
# New Order Save Behavior

New Order Save Behavior allows Salesforce to run custom application logic whenever an order product update causes a change to the parent order. You can activate New Order Save Behavior in Salesforce settings.

In Salesforce Summer ’20 and earlier, Salesforce didn’t run custom application logic when an order product update caused a change to the parent order. For example, a new order product causing a change to the order’s total amount. Users who wanted to enforce custom applications in these scenarios required further customizations for a workaround.

When New Order Save Behavior is active, Salesforce evaluates and runs these customizations whenever an order product update changes the parent order.

- Order and order product validation rules
- Order and order product Apex triggers and classes
- Flows, including processes

We recommend that you activate New Order Save Behavior. If it isn’t activated, order field tracking doesn’t track changes on orders when order products are modified for order amounts.

When you activate New Order Save Behavior, we recommend you test your custom application logic to ensure that it still works as intended.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important

- Packages don't support the New Order Save Behavior release update by default. Package providers can test and configure their packages to support the new behavior.
- If you use a package involving orders, wait for confirmation from your package provider before enabling the release update.
- You can install packages that support the Old Order Save Behavior on subscriber orgs that have enabled the New Order Save Behavior. However, we recommend you to verify that your package works with the new order save behavior.
- Starting Summer ‘21, Salesforce CPQ and Salesforce Billing support both [New Order Save Behavior and Old Order Save Behavior](https://help.salesforce.com/articleView?id=sales.new_order_save_behavior_intro.htm&type=5&language=en_US). Installations of Salesforce CPQ and Salesforce Billing Summer ’21 work on subscriber orgs regardless of the subscriber org’s order save behavior. If Salesforce CPQ and Billing is installed while the New Order Save Behavior release update is enabled, previous versions of Salesforce CPQ and Billing sometimes don’t work correctly.
- Starting Winter ‘25, the New Order Save Behavior is enabled by default in all new customer orgs. However, you can choose to disable it.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example

Your order has an Apex Trigger rule that updates the custom field NeedApproval\_\_c to True if the order amount is greater than $10,000.

```java
trigger OrderTrigger on Order (before update) {
    for(Order ord : Trigger.new) {
        if (ord.TotalAmount > 10000) {
            ord.NeedApproval__c = true;
        }
    }
}
```

If New Order Save Behavior is active, Salesforce runs the rule whenever you add or edit an order product on the order. If New Order Save Behavior is inactive, Salesforce runs the rule only when you insert or update the order.

#### See Also

- [_Second-Generation Managed Packaging Developer Guide:_ Test and Respond to the New Order Save Behavior](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_order_save_behavior.htm)