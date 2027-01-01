---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b0e8c508f95fb58c3f11e8b54116082e58ccf8f320fdbea7257bfe32572f303
title: Transaction Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_transaction_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_transaction_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95c7c7cd775ff2b84a3f8012c6b1a2e7540ea98fa23837dd4c2c5b5f48a56b30
description: Transaction Header is a navigation and control component that displays a header with a dynamic Back or Cancel button at the top of Product Configurator. The component allows users to exit the configurator and navigate back to the parent transaction record. Transaction Header has no output properties and doesn’t listen to any events.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Header

Transaction Header is a navigation and control component that displays a header with a dynamic Back or Cancel button at the top of Product Configurator. The component allows users to exit the configurator and navigate back to the parent transaction record. Transaction Header has no output properties and doesn’t listen to any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Transaction Header Responsibilities

- Show the Back/Cancel button with dynamic label
- Navigate back to parent transaction record
- Show confirmation dialog before canceling, when the user isn’t in preview mode
- Handle preview mode without confirmation
- Fire CustomEvent to close Product Configurator

## Transaction Header API Name

S01\_TransactionHeader

## Input Properties

Transaction Header accepts data from this property, set by users.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| transactionRecord | Object | Yes | Transaction record data (parentId, parentName, origin) |

## Events Transaction Header Fires

Transaction Header fires this custom event to close Product Configurator.

    
| **Event Name** | **Bubbles** | **Composed** | **When is it Fired** | **Purpose** |
| --- | --- | --- | --- | --- |
| proceed | Yes | Yes | User confirms cancel (non-preview mode) | Close configurator without saving |