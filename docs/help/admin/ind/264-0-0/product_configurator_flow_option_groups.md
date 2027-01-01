---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee9de6b7dae9e5bbc56bc09dbc6bf26c783c185edb03fba4098abd1cc2b07c52
title: Option Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_option_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_option_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114871c0237f47728dbb3f691c638ab411a28cfa9af28c6a87d020e54c366606
description: Option Groups is the container component that shows child products organized into groups. The component manages option selection, dynamic option addition, cloning, and search navigation. Option Groups has no output properties.
products:
  - Revenue Cloud
release: "264"
---
# Option Groups

Option Groups is the container component that shows child products organized into groups. The component manages option selection, dynamic option addition, cloning, and search navigation. Option Groups has no output properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Option Groups Responsibilities

- Show product options organized by groups
- Support tabs and accordion display
- Process selection changes from child option components
- Show window for browsing and adding dynamic options
- Show window for cloning existing transaction items
- Handle navigation to searched options
- Publish Lightning Message Service (LMS) events to send selection changes, clone requests, and navigation to Data Manager
- Manage context definition changes for customizable fields

## Option Groups API Name

S01\_OptionGroups

## Input Properties

Option Groups receives input from parent or flow components, set by the customer.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| optionGroups | Array | Yes | Array of option groups from DataManager |
| salesTransactionItems | Array | No | Transaction items data |
| contextDefinition | String | No | Context definition ID |
| contextMetadata | String/Object | No | Metadata for STI attributes |
| portion1SelectedFields | String/Array | No | Custom fields for portion 1 |
| portion2SelectedFields | String/Array | No | Custom fields for portion 2 |
| currencyCode | String | No | Currency code for price display |
| isDesignTime | Boolean | No | Whether in design or preview mode |
| disabled | Boolean | No | Disables all option selection controls (checkboxes, radio buttons, quantity inputs, configure buttons). |
| isApiInProgress | Boolean | No | Whether API call is in progress |
| variant | String | No | Display mode: "tabs" or "accordions" |
| layoutMode | String | No | Layout mode: "standard" or "compact" |
| isNonBlockingEnabled | Boolean | No | Enable non-blocking mode |
| isGroupRampEnabled | Boolean | No | Enable group ramp functionality |
| showInlineAttributes | String | No | Whether to show inline attributes |
| numberOfInlineAttributes | Number | No | Number of inline attributes to display |
| searchResultOptionId | String | No | PRC ID of search result option |
| origin | string | No | Name of the transaction record's parent object. |

## Events Option Groups Listens To

Option Groups listens to the `getProductFlowByProductId` wire adapter. When a user selects Add Options for a dynamic option group, the wire adapter fetches the associated Flow API name to open the dynamic option flow window.

    
| **Wire Adapter** | **Source** | **What it listens for** | **Handler Method** | **Purpose** |
| --- | --- | --- | --- | --- |
| getProductFlowByProductId | lightning/industriesEpcApi | Product flow data for dynamic options | setFlowId() | Retrieves flow API name for dynamic option window |

## Events Option Groups Fires

Option Groups fires LMS events and the FlowAttributeChange event.

Option Groups fires the LMS events shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| LMS\_EVENTS.VALUE\_CHANGE | User changes attribute value | Notify DataManager of the changes to the options |
| cloneItems | User clones transaction items | Notify DataManager to clone STIs |
| contextDefinitionChange | Context definition changes | Notify DataManager of context definition change |
| navigate (search) | User cancels search mode | Notify DataManager to clear search result |

This table shows the LMS\_EVENTS.VALUE\_CHANGE payload field types for Option Groups.

  
| **Field** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| isSelected | When a product is selected or deselected | Notify DataManager of the changes to the options for selecting a product |
| Quantity | When quantity is changed | Notify DataManager of the changes to the options for changing the quantity |
| AttributeField | When the attribute value in option card is changed | Notify DataManager of the changes to the options for changing the attribute value |
| ProductSellingModel | When ProductSellingModel value is changed | Notify DataManager of the changes to the Product Selling Model value change |
| CustomProductName | When a custom product name is changed | Notify DataManager of the changes to the options - changing the product name |
| ContextFields | When Context field values is changed in option card | Notify DataManager of the changes to the options change in context value |
| addedNodes | When there’s a change in addedNodes | Notify DataManager of the changes to the addedNodes |
| PromotionAdd | When promotion is added | Notify DataManager of promotion add |
| PromotionRemove | When promotion is removed | Notify DataManager of promotion remove |

Option Groups fires the FlowAttributeChange event shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| FLOW\_ATTRIBUTE\_CHANGE | User changes inline attribute | Notify flow of attribute change |