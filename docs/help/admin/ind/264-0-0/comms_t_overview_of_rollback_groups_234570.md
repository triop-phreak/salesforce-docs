---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c50ab59672cc97811dd1a287b2954ca90de4ef441ec67e77e549ac66ec16ac
title: Overview of Rollback Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_overview_of_rollback_groups_234570.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_rollback_groups_234570.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd2fa092bfe5c9096db8074a8c0b35c73d3d0b202c4b93fa4474d5f4286ab127
description: Rollback groups help you control the order in which items are rolled back when an order is canceled.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Overview of Rollback Groups

Rollback groups help you control the order in which items are rolled back when an order is canceled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Rollback groups and rollback plans are not dependent on one another. They can operate independently or together. For information about rollback plans, see [Configuring Plan Definitions for Rollback or Amendment](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5 "You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.")

Normally, orchestration items are rolled back in the same order that they were originally rolled out. That is, if the orchestration plan called for "Provision the line" followed by "Configure the DSLAM," then when the order is canceled, first the line provision will be rolled back, and then the DSLAM configuration will be rolled back:

![An illustration showing that orders are rolled back in the exact same order that they were original executed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__rollback__seq1.png)

With a rollback group, you can override the default order of the rollback. When you create a rollback group, the items in that group are rolled back in the opposite order from the default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

It might take several tasks to roll back a single task from the original order. For example, **Activate TV Package** (with three channels) might be a single task. But to deactivate the package, you might have to run a separate task to cancel each channel. A rollback group changes whether **Activate TV Package** gets rolled back before or after other items in the original order, but it does not affect the order that the three channels are canceled.

## Simple rollback group

In the following example, there's a rollback group for items C and D. Without the group, they'd be rolled back in the same order that they first occurred. But because they're in a rollback group, their order changes:

![A chart showing a rollback group among other items. The rollback group is rolled back in the opposite order from how the items were originally executed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__rollback__seq2.png)

## Multiple rollback groups

You can have multiple rollback groups within a single order. OM rolls back in the default order until it finds a rollback group, then reverses the order for that group, then continues with the default order until it finds another rollback group.

In the following example, there are two rollback groups, one right after the other:

![A chart showing two rollback groups, rolling back independently of each other.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__rollback__seq3.png)

## Non-sequential rollback groups: Not supported

Rollback groups can only include items that rolled out sequentially with other items in the same group. For example, if the original orchestration plan called for "Provision the line" and then "Bill the customer" and then "Configure the DSLAM," your rollback plan can include the first two, the last two, or all three. But it cannot contain only "Provision the line" and "Configure the DSLAM."

If you set up a rollback plan with non-sequential items, the plan just won't work:

![A chart showing a rollback group containing items that aren't next to each other in execution.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__rollback__seq4.png)