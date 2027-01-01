---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 216b9736d110b7bc127c8d3feb757badc859603ee793aa5a2eef3bc0c9087fab
title: Product Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_product_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_product_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eacd90f2f90dab6be9f12edd2eb0e6ea222a30b91f81e750279d578730cb85b
description: Product Header shows product information at the top of each product or option in Product Configurator. The component shows product name, description, image, quantity input, pricing, and Product Selling Model (PSM) selection. It's a UI presentation component that publishes user changes via Lightning Message Service (LMS) events. Product Header has no output properties.
products:
  - Revenue Cloud
release: "264"
---
# Product Header

Product Header shows product information at the top of each product or option in Product Configurator. The component shows product name, description, image, quantity input, pricing, and Product Selling Model (PSM) selection. It's a UI presentation component that publishes user changes via Lightning Message Service (LMS) events. Product Header has no output properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Product Header Responsibilities

- Display product information including name, description, image, quantity, and price
- Handle user input including quantity changes, PSM selection, and custom product name editing
- Send user input to Data Manager via LMS events
- Show configurable fields in the top and bottom regions of the configurator
- Support standard and compact layout modes
- Validate quantity input and custom product names

## Product Header API Name

S01\_Header

## Product Header Input Properties

The Product Header receives input from parent or flow components, set by the customer.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| header | Object | No | Main product header data (quantity, price, name, PSM) |
| currencyCode | String | No | Currency code for price display |
| quantityReadOnly | Boolean | No | Makes quantity field read-only |
| isClassContext (Product Classification Preview Mode) | Boolean | No | Whether the component is in class context mode |
| isApiInProgress (isApiInProgress) | Boolean | No | Whether an API call is in progress |
| isDesignTime (isDesignTime) | Boolean | No | Whether in design or preview mode |
| disabled | Boolean | No | Disables all inputs |
| layoutMode | String | No | Layout mode (standard or compact) |
| contextMetadata | String | No | Metadata for STI attributes (labels, data types) as a JSON String |
| eligiblePromotions | Array | No | List of promotions available for this product |
| isNonBlockingEnabled | Boolean | No | Whether non-blocking is enabled |

## Events the Product Header Listens To

Product Header listens to Lightning Message Service (LMS) events and wire adapters.

Product Header subscribes to the message channel to receive state updates as LMS events from the Data Manager. The Product Header listens to the LMS events shown in this table.

  
| **Event Action** | **Handler Method** | **What it does** |
| --- | --- | --- |
| valueChange | handleLmsMessage() | Tracks which field is being changed |
| navigate (type='cancel') | handleLmsMessage() | Tracks cancel navigation |

The Product Header listens to the wire adapter event shown in this table.

    
| **Wire Adapter** | **Source** | **What it listens for** | **Handler Method** | **Purpose** |
| --- | --- | --- | --- | --- |
| MessageContext | lightning/messageService | Message context for LMS | Not applicable (provides context) | Enables LMS communication |

## Events the Product Header Fires

The Product Header fires the Lightning Message Service (LMS) event shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| LMS\_EVENTS.VALUE\_CHANGE | User changes fields | Notify Data Manager of the changes |