---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596ffd1890e8cb7d5c7ddd0b8a0101145bc65558d9af027c102c7052b1506956
title: Delete the Resolve Fallout Orchestration Item Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_delete_the_resolve_fallout_orchestration_item_definition_238339.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_delete_the_resolve_fallout_orchestration_item_definition_238339.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46595030677e5dfe72eabaa342bfc4741388f0e8b757bc066add4350562b844c
description: If a callout or autotask has failed before an order is canceled, OM moves that item to a Failed Discarded state, and adds a manual task to check for fallout. If you'd rather that OM didn't add that manual task, you can delete its definition from the relevant orchestration plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Delete the Resolve Fallout Orchestration Item Definition

If a callout or autotask has failed before an order is canceled, OM moves that item to a Failed Discarded state, and adds a manual task to check for fallout. If you'd rather that OM didn't add that manual task, you can delete its definition from the relevant orchestration plan.

When an order is canceled, operators can occasionally miss the fact that a task had failed before cancellation. By default, OM inserts a manual task as a reminder to check for fallout. This manual task is included in the **Resolve Orchestration Fallouts** orchestration plan definition, but you can delete it if you'd prefer to ignore tasks that fail before cancellation.

To delete the Resolve Fallout Orchestration item definition, follow these steps:

1. Click the App Launcher.
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Start typing orchestration. When the link for **Orchestration Plan Definitions** appears in the results, click it.
3. Make sure that you're seeing all the plan definitions. If the top of the page says **Recently Viewed**, then click those words and select **All**.
    
    ![The top of the Orchestration Plan Definitions page, with All selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_all_plan_defs.png)
4. Scroll down, or search in the Search field, for **Resolve Orchestration Fallouts**, then click it.
5. Click the **Related** tab at the top of the page.
6. Click the arrow to the right of **Resolve Fallout**, then click **Delete**.
    
    ![Orchestration Plan Definition, with the Delete button highlighted for the Resolve Fallout item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_del_item_def.png)
7. When asked whether you're sure that you want to delete the item, click **Delete**.

The **Resolve Fallout** item is deleted. When orders are canceled, OM will not insert a manual task to remind operators to check for fallout, even if an orchestration item had failed before the cancellation.