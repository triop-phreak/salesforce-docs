---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eb2b0bbc4096a79f2527d4977c3e550e1d3e8115afe6a5763f1316a59dc315a
title: Return Orders and Return Order Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_return_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb557115c23dc37abe1b6679552e4f244ca8c3b0c73032ca791c84884d66a107
description: Track and manage the end-of-life and reclamation journeys for your internal hardware inventory from a centralized app. Return orders give your IT department real-time visibility into incoming devices, automate quantity rollups at target stockrooms, and maintain an accurate audit trail of asset state changes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Return Orders and Return Order Line Items

Track and manage the end-of-life and reclamation journeys for your internal hardware inventory from a centralized app. Return orders give your IT department real-time visibility into incoming devices, automate quantity rollups at target stockrooms, and maintain an accurate audit trail of asset state changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Purpose and Business Value

By using return orders and return order line items streamlines asset reclamation and asset refresh lifecycles. This structured approach provides greater operational flexibility than standard stockroom product transfers because it focuses explicitly on hardware items returned by your users.

Key workflows provide these operational benefits.

- **Flexible Routing:** Route different devices from a single service request to various targeted stockrooms or disposal vendors simultaneously.
- **Inventory Accuracy:** Automatically update state-based quantity fields at destination locations upon receiving a device.
- **Audit Trail Tracking:** Log a continuous chronological record of every state transition in the centralized asset timeline.

## Core Data Model

The asset return system organizes records in a parent-child structure to manage overarching pickup logistics alongside individual serialized assets.

- **Return Order:** Tracks the top-level request to collect hardware items and route them to a single destination workspace. This record links directly to the parent service request.
- **Return Order Line Item:** Represents a specific physical piece of hardware tied to the return. Each line item links to an individual asset record and its corresponding product item record.

**Location-Based Destination Routing**

When inventory managers plan a reclamation workflow, the destination selected for each device determines how records generate.

- **Single Return Order:** The system creates one return order record if all assets in a request go to the same stockroom site.
- **Multiple Return Orders:** The system creates separate return order records if assets go to different stockrooms. For example, you can route a laptop to a central depot and a mobile phone to a local stockroom.

## Asset Status Progression

As a return order moves through its operational lifecycle stages, background automation updates the status on the linked asset record.

  
| Lifecycle Phase | Asset Status | System Action |
| --- | --- | --- |
| Initiation | Pending Reclaim | Updates the asset status upon adding a line item to a draft return order. |
| Shipping | In Transit | Updates the asset status when a user transitions the return order to a sent state. |
| Receiving | Reclaimed | Updates the asset status when an inventory manager marks the order as received. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note When an asset reaches the Reclaimed status, it remains in a transient state at the destination stockroom. An authorized user should evaluate the device for refurbishment, deployment reissue, or secure hardware disposal before it returns to active stock.

## Auditability and Asset Activity

Centralized transactional tracking records every significant event in the return lifecycle directly to the asset timeline. This automated process maintains an immutable audit trail capturing these specific data points.

- **Transaction Type:** Logs events such as adding an asset to a return order line item.
- **Field Updates:** Captures historical values and current values for tracking state drift.
- **User Information:** Records the ID of the modifying user and an explicit timestamp of the change.

## Asset State Reversion

When a user cancels a return order or an associated service request before completion, the reversion logic safeguards inventory data integrity. The system automatically reverts linked hardware assets to their most recent valid status, such as changing from _Pending Reclaim_ back to _Assigned_. This automated cleanup keeps inventory counts synchronized without manual administrative intervention.