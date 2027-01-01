---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa59fe1f1681218dede9e00dee3ded5493c92af9678bc11fa72e962e8bd9f227
title: Configuring OM for In-Flight Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_om_for_in_flight_amendments_234400.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_for_in_flight_amendments_234400.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4557aab7bc1a6fd0385ab094f9dd5a90420edf2553ba3bdd517f607943d7a56a
description: With Industries Order Management, Spring '20, you can cancel or amend submitted orders before they've reached the point of no return (PONR).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configuring OM for In-Flight Amendments

With Industries Order Management, Spring '20, you can cancel or amend submitted orders before they've reached the point of no return (PONR).

For a detailed explanation of the logic and design of in-flight orders in OM, see [In-flight Amendments in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendments_in_order_management_233590.htm&release=264.0.0&type=5 "Industries CPQ and Order Management allow a fulfillment operator to change a submitted order before it reaches the point of no return. These kinds of changes are called in-flight amendments.")

To configure OM for in-flight amendments, do the following things:

- Configure the point of no return (PONR) for an orchestration plan definition: See [Configuring the Point of No Return (PONR)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_the_point_of_no_returnponr__234415.htm&release=264.0.0&type=5 "As a fulfillment designer, you can set an order item to be a point-of-no-return (PONR). Once an item has reached the PONR, it can't be canceled or otherwise amended unless you've selected the Force Supplementals option for that order, which is available in the Spring '22 release.")
- Configure rollback plans (for canceling in-flight orders) and amendment plans (for making changes other than canceling orders): See [Configuring Plan Definitions for Rollback or Amendment](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5 "You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.")

- **[Configure the Point of No Return (PONR)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_the_point_of_no_returnponr__234415.htm&release=264.0.0&type=5)**  
    As a fulfillment designer, you can set an order item to be a point-of-no-return (PONR). Once an item has reached the PONR, it can't be canceled or otherwise amended unless you've selected the **Force Supplementals** option for that order, which is available in the Spring '22 release.
- **[Configure Plan Definitions for Rollback or Amendment](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5)**  
    You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.
- **[Dependencies Within and Between Orchestration Plan Definitions](https://help.salesforce.com/s/articleView?id=ind.comms_t_dependencies_within_and_between_orchestration_plan_definitions_234554.htm&release=264.0.0&type=5)**  
    Each orchestration item can be associated with only one of each type of plan definition. However, each plan definition can be associated with multiple orchestration items.
- **[Overview of Rollback Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_rollback_groups_234570.htm&release=264.0.0&type=5)**  
    Rollback groups help you control the order in which items are rolled back when an order is canceled.
- **[Create a Rollback Group](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_rollback_group_234613.htm&release=264.0.0&type=5)**  
    Rollback groups help you control the order in which items are rolled back when an order is canceled. You add a rollback group to the items that might be rolled back. (That is, you do not add a rollback group to the rollback item, but to the original item.)
- **[In-Flight Amendment: Changing the Default Behavior of a Running Order Item](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendmentchanging_the_default_behavior_of_a_running_orderitem_234637.htm&release=264.0.0&type=5)**  
    You can change the default behavior of a running order item so that it is frozen when an order is canceled or being otherwise amended. The default behavior is that it keeps running.
- **[Amend Push Event](https://help.salesforce.com/s/articleView?id=ind.amend_push_event.htm&release=264.0.0&type=5)**  
    Amend Push Event is a push event setting that transitions a Running push event to the Amended state when its preceding callout is amended via a supplemental order. If the preceding amended callout has compensation tasks configured to run, those new tasks don't have to wait for the previous push event to complete before executing.