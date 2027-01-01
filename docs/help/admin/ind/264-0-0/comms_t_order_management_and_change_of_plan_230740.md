---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183cbb649868182e93d75a3d47a5dd894e07ade3c294433a4ed53890a4cb4fe5
title: Order Management and Change of Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_and_change_of_plan_230740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_and_change_of_plan_230740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2903ad158ac07321d63424ef218282d173638b6ba921e5c8d68121073dd0fcd6
description: The CPQ Change of Plan feature lets customers change or migrate their services and plans after the initial purchase. Order Management supports this feature. These examples show how a change of plan works, including how fulfillment request lines (FRLs) get the Modify action when offers are bundled or unbundled.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management and Change of Plan

The CPQ Change of Plan feature lets customers change or migrate their services and plans after the initial purchase. Order Management supports this feature. These examples show how a change of plan works, including how fulfillment request lines (FRLs) get the Modify action when offers are bundled or unbundled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For details about how the Change of Plan feature works in CPQ, see: [Change of Plans in Industries CPQ and Product Catalog](https://help.salesforce.com/s/articleview?id=ind.comms_change_of_plans_in_industries_cpq_and_product_catalog.htm)

Throughout this page, we use the following conventions:

![Legend for the graphics, showing blue boxes as commercial products, green ones as technical products, ovals as attributes, blue lines as parent-child relationships, and dotted orange lines as decomp relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_legend.png)

## A Simple Change of Plan

Let's say that there are two plans that a customer can choose from: a small plan and a medium one.

- The Small plan includes: TV, Internet, and Netflix
- The Medium plan includes: TV, Internet, and Phone

So both plans include three items, but they're not the same three. The following image shows how the two plans are modeled in the catalog.

![Decomposition plan in the catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_catalog.png)

Our customer signs up for the Small plan, so we can ignore the Medium one for right now. The small plan, with its decomposition, looks like the following image. The **Small** item has a Billing Code attribute with a value of **S** (for Small).

![Decomposition plan when customer uses the small plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_small_plan.png)

But now the customer decides to switch to the Medium plan. What does this look like in Order Management?

To keep things simple, let's start with only the order items, rather than the decomposition.

![Decomposition plan with only order items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_change_sm.png)

So what's happening? CPQ Management does the following things:

- Disconnects the Small plan with the subaction of **Replace**.
    
    - Disconnects Netflix altogether
    - Disconnects TV and reassigns it (that is, gives it the subaction of **Reassign**)
    - Disconnects Internet and reassigns it (that is, gives it the subaction of **Reassign**)
- Adds the Medium plan, with the subaction of **Replace**. The Billing Code attribute becomes **M** (for Medium).
    
    - Adds TV with the subaction of **Reassign**.
    - Add Internet with the subaction of **Reassign**.
    - Adds Phone

For the full picture, here's a chart showing the change including decomposition changes.

![A chart showing the change including decomposition changes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_change_deco.png)

Here are decomposition rules (affecting the green boxes) that are followed during the change. Before the Summer '21 release, some of these rules were handled a little differently.

- After decomposition, the decomposed items are compared to the ones in the existing inventory item (in this case, the Small plan). If there's a difference in attribute values, then the item is given the **Modify** action. Otherwise, it's given the **NoChange** action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Parent decomposition items are given the **Modify** action if any child item has been modified.
    
    - Both plans have **TV** and **Internet**, so their decomposition items are marked with **NoChange**. The subaction is **Reassign**, as they're moved to the new plan.
    - **Netflix** doesn't exist in the Medium plan. So, the fulfillment request lines that are decomposed from the Netflix item (that is, its **Activation Item** and **STB**) have the action of **Disconnect**.
    - **Phone** doesn't exist in the Small plan, but is in the Medium one, so its activation item has the action of **Add**.
    - The **Activation** decomposition item is given the action of **Modify**, because it has at least one fulfillment request line (or FRL) that's being modified. In this case, it has two FRLs being modified (the ones that are decomposed from Netflix and Phone).
- Order items that are linked through order item relationships are decomposed together.
- If an upstream item (like an order item) has a subaction of either **Replace** or **Reassign**, then its downstream items have the **Reassign** subaction. If the upstream item has no subaction, then its downstream items have no subaction.
- The technical products decomposed from order items that have an OrderItemRelationship record are merged to form a single Fulfillment Request Line (FRL), instead of separate Add and Disconnect FRLs. The action on the decomposed FRL is changed from the default value NoChange and is set to Modify.
- Scopes are applied following the usual decomposition rules.

## A Change of Plan with Multilevel Decomposition

In this case, there's a more complicated order, which has more than one layer of decomposition.

Let's say that there are three offers:

- Fiber internet: Includes Broadband, Video Streaming, and Firewall.
- VDSL internet: Includes Broadband, Video Streaming, and Email.
- ADLS internet: Includes Broadband, Video Streaming, and Email.

So they all include Broadband and Video Streaming. But whereas VDSL and ADSL include Email, Fiber includes Firewall instead. The following image shows how the three plans are modeled in the catalog.

![A sample multilevel decomposition in the catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_multi_cat.png)

Our customer orders the ADSL plan, which includes Broadband, Video Streaming, and Email. The speed (see the **Speed** attribute) is 20 Mbps.

![A sample order, based on the catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_multi_order.png)

Now the customer changes the plan. They want to upgrade to VDSL, to take advantage of 40 Mbps. The change is represented in the following image:

![The sample order with a change.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_multi_chng.png)

Following the same rules as for a simple change of plans, Order Management handles the change. Items change because their attributes change, or (in the case of Billing account) because one or more children change. Items that are deleted or added (for example, DSLAM RFS) have no subaction.

## How Bundling and Unbundling Affect FRL Actions

When a change of plan bundles or unbundles offers, some FRLs get the Modify action even though their attributes and children don't change. The Modify action shows that the FRL has a new parent or lost its parent.

## When FRLs Get the Modify Action

These rules apply during a change of plan when a condition on a decomposition relationship changes for the top-level FRL. A decomposition relationship defines how an offer breaks down into the technical products that fulfill it.

- When a condition becomes true, Order Management adds a top-level FRL. This is bundling.
- When a condition becomes false, Order Management disconnects a top-level FRL. This is unbundling.

In both cases, each direct child of that top-level FRL that has the NoChange action becomes Modify. A direct child that already has the Modify or Add action keeps it. FRLs below the direct children follow the decomposition rules in A Simple Change of Plan. Those FRLs have the NoChange action when the inventory item and the FRL are identical.

## Bundling

Bundling adds a new top-level FRL to the hierarchy. For example, the Internet and TV offers merge into a new Telco offer. Telco CFS, the customer-facing service (CFS) for the new offer, becomes the parent of Internet CFS and Technology Line CFS.

**Bundling**

![Before and after diagrams. Before, Internet CFS is the parent of Port CFS, and Technology Line CFS stands alone. After, a new Telco CFS line with the Add action is the parent of Internet CFS and Technology Line CFS, which are Modify. Port CFS stays NoChange under Internet CFS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_bundle.png)

- Telco CFS, the new top-level FRL, get the Add action.
- Internet CFS and Technology Line CFS get the Modify action because Telco CFS is now their parent.
- Port CFS follows the usual decomposition rules.

## Unbundling

Unbundling disconnects the top-level FRL of a hierarchy. For example, Telco CFS is disconnected. Its direct children, Internet CFS and Technology Line CFS get Modify action.

**Unbundling**

![Before and after diagrams. Before, Telco CFS is the parent of Internet CFS and Technology Line CFS, and Internet CFS is the parent of Port CFS. After, Telco CFS is Disconnect and no longer a parent. Internet CFS and Technology Line CFS are Modify. Port CFS stays NoChange under Internet CFS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_unbundle.png)

- Telco CFS, the top-level FRL, gets the Disconnect action.
- Internet CFS and Technology Line CFS get the Modify action because their parent was disconnected.
- Port CFS follows the usual decomposition rules.

## Splitting One Bundle Into Two

Splitting combines both rules. For example, the Transform Multiplay Offer action splits one bundle into two new bundles. Order Management disconnects the old top-level FRL and adds a top-level FRL for each new bundle.

**Splitting**

![Before and after diagrams. Before, Telco CFS is the parent of Internet CFS and Technology Line CFS. After, Telco CFS is Disconnect, and Internet Bundle CFS and TV Bundle CFS are new Add lines. Internet CFS and Technology Line CFS are Modify under the new parents. Port CFS stays NoChange under Internet CFS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cop_split.png)

- Telco CFS, the old top-level FRL, get the Disconnect action.
- Internet Bundle CFS and TV Bundle CFS, the new top-level FRLs, get the Add action.
- Internet CFS and Technology Line CFS get the Modify action because they have new parents.
- Port CFS follows the usual decomposition rules.