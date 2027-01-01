---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7bc17ed0f23fce5fa57b532cdc408934b9d364fe010b04d6b3b63bfd13d93f3
title: Dependencies Within and Between Orchestration Plan Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_dependencies_within_and_between_orchestration_plan_definitions_234554.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_dependencies_within_and_between_orchestration_plan_definitions_234554.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8362c0fcecb71c2a2fecc2b13b3804f75fb955634395445998483f182522529
description: Each orchestration item can be associated with only one of each type of plan definition. However, each plan definition can be associated with multiple orchestration items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Dependencies Within and Between Orchestration Plan Definitions

Each orchestration item can be associated with only one of each type of plan definition. However, each plan definition can be associated with multiple orchestration items.

You must set the dependencies between items associated with a single plan. (That is, set which item is handled first, second, and so on.) You do not need to set dependencies between plans.

For example, the image below shows two rollback plans, purple and red, within a single order. Both rollback plans are associated with two orchestration items. The designer must set dependencies between the tasks within each plan, but there's no need to set one between the purple and the red plans.

![A visualization of orchestration, showing two plans, one highlighted in purple and one in red.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_rollback_dependencies.png)

By default, rollback plans are executed in the same order as the original tasks. However, you can configure this behavior using rollback groups. See [Creating a Rollback Group](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_rollback_group_234613.htm&release=264.0.0&type=5 "Rollback groups help you control the order in which items are rolled back when an order is canceled. You add a rollback group to the items that might be rolled back. (That is, you do not add a rollback group to the rollback item, but to the original item.)").