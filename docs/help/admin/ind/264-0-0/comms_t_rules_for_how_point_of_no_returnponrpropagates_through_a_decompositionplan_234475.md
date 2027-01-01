---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49da8a95e05ebf81b1718600059684d81b3421cf66645dae358fef6168555100
title: Rules for How Point of No Return (PONR) Propagates through a Decomposition Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_rules_for_how_point_of_no_returnponrpropagates_through_a_decompositionplan_234475.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_rules_for_how_point_of_no_returnponrpropagates_through_a_decompositionplan_234475.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa97b07047c7208a4ac107d4311f4bbc523cbdb96a1c33fb48124864c3687786
description: This topic provides an overview of how the PONR feature works in a decomposition plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Rules for How Point of No Return (PONR) Propagates through a Decomposition Plan

This topic provides an overview of how the PONR feature works in a decomposition plan.

Once an order item has reached the PONR, it generally cannot be canceled or amended, unless you have selected the **Force Supplementals** option for that order (see [Allow Supplemental Changes after PONR (Point of No Return)](https://help.salesforce.com/s/articleView?id=ind.comms_t_allow_supplemental_changes_after_ponrpoint_of_no_return__234861.htm&release=264.0.0&type=5 "As of the Spring '22 release, you can allow an order to be changed, even after an item in the order has reached the point of no return. Select the Force Supplementals option on an order to allow that order to be amended.")). But in some cases, you can still cancel or amend other order items in the same order. This topic explains which items can and cannot be canceled or amended after an order item has reached the PONR.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This information is relevant for Spring '20 and later. If you're using an earlier version of Order Management, then no part of the order can be canceled or amended when any item reaches the PONR.

When an orchestration item that is marked as PONR moves to a Running state, then the following state changes occur:

- The order items that are linked to the PONR orchestration item are marked as PONR.
- All upstream order items are marked as PONR, all the way to the root order item.
- All children of the root order item, and their children, are marked as PONR.

Note: This means that every bundle will be either past the PONR or not. There's no case in which only some items in a bundle can be canceled or amended. If every root order item is past the PONR, then the order itself is past the PONR, and no part of it can be canceled or amended.

## Example of PONR in an order

The following workflow shows a simple order with two order items (Mobile line and Digital TV), neither of which have yet reached the PONR.

![A simple chart showing the relationships between orchestration items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__ponr__chart1.png)

Now we'll say that the orchestration item associated with **Activation Item** has reached the PONR. Immediately, Activation Item is marked as PONR, and so are several other items as shown below:

![A chart showing that when certain items reach the PONR, it means that you can longer change items in that item's hierarchy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__ponr__chart2.png)

The entire bundle **Mobile line** has reached the PONR and cannot be canceled or amended.

Here's what has happened:

1. **Activation Item** reached the PONR.
2. Because Activation Item reached the PONR, the upstream item (**Mobile Activation Specification**) reached the PONR.
3. Because Mobile Activation Specification reached the PONR, the upstream root item (**Mobile Line**) reached the PONR.
4. Because Mobile Line reached the PONR, its child (**VAS**) reached the PONR.
5. Because VAS reached the PONR, its child (**Data Roaming**) reached the PONR.

**Digital TV** has not reached the PONR and it can be canceled or amended, even though other items in the order cannot be canceled or amended.