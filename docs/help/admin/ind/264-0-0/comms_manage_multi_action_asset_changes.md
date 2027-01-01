---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3026e12ae64a95177c452fa7d65a6d1d477dba9f6078698daa97563f24407cd
title: Manage Multi-Action Asset Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_multi_action_asset_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_multi_action_asset_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f574365a1ae683660a86462ed54d0f5aafb990a21e31f3bd954b76af4dd5004e
description: Multi-Action Asset Changes consolidates multiple service changes, amendment, renewal, cancellation, and new purchases into a single unified Quote, Order, or shopping cart using Revenue Management Connect APIs. Instead of creating separate documents for each action, you combine all changes into one transaction with a single approval workflow and unified activation. This reduces manual processing, applies a single net price across all actions, and ensures dependent service relationships stay in sync throughout the transaction.
products:
  - Communications
release: "264"
---
# Manage Multi-Action Asset Changes

Multi-Action Asset Changes consolidates multiple service changes, amendment, renewal, cancellation, and new purchases into a single unified Quote, Order, or shopping cart using Revenue Management Connect APIs. Instead of creating separate documents for each action, you combine all changes into one transaction with a single approval workflow and unified activation. This reduces manual processing, applies a single net price across all actions, and ensures dependent service relationships stay in sync throughout the transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, and Developer Editions with Communications Cloud Advanced</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To initiate RLM Asset Actions - Amendment | InitiateAmend API |
| To initiate RLM Asset Actions - Renewal | InitiateRenewal API |
| To initiate RLM Asset Actions - Cancellation | InitiateCancellation API |

Multi-Action Asset Changes change how you handle service lifecycle operations in Revenue Cloud for Communications. Previously, each action to cancel, amend, renew, or add required a separate order, leading to operational complexity. Now, consolidate all changes into a single transaction. Instead of creating separate documents, combine amendment, renewal, cancellation, and new purchases into one record with a single approval workflow and unified activation.

For example, Site Consolidation (Cancel + Amend): A customer is closing two offices and wants to simplify their service. To handle this efficiently, initiate cancellation for Static IP blocks at the two closed sites. This action creates a new Order with the cancellation details. Now use that Order ID and initiate an amendment to reduce Mobile Voice Lines from 200 to 160 lines. Both the cancellation and amendment now appear on the same Order. Instead of two separate orders, the customer sees one Order with both changes, one net price, and one approval workflow.

Contract Renewal + Upsell (Renew + Amend): A customer's SD-WAN contract is expiring and they want to upgrade their Internet bandwidth at the same time. To consolidate both needs, initiate a renewal for SD-WAN Managed Service for another 12-month term. This action creates a new Quote with the renewal details. Now use that Quote ID and initiate an amendment to increase Fiber Internet capacity from 5 sites to 8 sites. Both the renewal and amendment now appear on the same Quote. The customer approves once, and both changes activate together with combined pricing reflected in a single document.

## Available APIs

Use Revenue Management Connect APIs to consolidate multiple service changes into a single quote, order, or shopping cart by specifying which assets to modify and how to combine them on the same record.

  
| API | Description | Key Parameters |
| --- | --- | --- |
| Asset Amendment | Specify assetIds, amendmentStartDate, and quantity or service changes to amend existing assets. | assetIds, outputRecordType, outputRecordId, amendmentStartDate, quantityChange, contractId, and opportunityId |
| Asset Renewal | Specify assetIds and renewalStartDate to renew term-defined products. | assetIds, outputRecordType, outputRecordId, renewalStartDate, renewalEndDate, and contractId |
| Asset Cancellation | Specify assetIds and cancellationDate to cancel existing assets. | assetIds, outputRecordType, outputRecordId, and cancellationDate |

Use the Consumer Asset-to-Cart API to enable customers to update multiple services at once and keep all changes together in a single shopping cart on your web store.

  
| Action | Description | Key Parameters |
| --- | --- | --- |
| Initiate Asset Amend | Specify assetIds, webStoreId, and amendment details so customers can amend assets directly in your web store and consolidate amendments into a single cart. | assetIds, outputRecordType, webStoreId, outputRecordId, amendmentStartDate, and quantityChange |

## Business Use Cases

Multi-Action Asset Changes integrates with the business APIs to enable seamless self-service shopping experiences where customers can consolidate multiple service changes into a single transaction.

A residential customer browses Global Corp's website to upgrade their Fiber Plus plan and add service at a new location. The system creates a shared cart via Place Sales Transaction API, consolidates the amendment and new Fiber Starter purchase by using the same outputRecordId, and shows multi-service promotions. When submitted, the cart converts to a single order that consolidates both actions, applies a single approval, and bundles pricing.