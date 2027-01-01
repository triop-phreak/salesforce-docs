---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 539a519f2fe080fd2f3598b4535ea4ed899550dbcd2c13d697c6a13645234991
title: Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 475a238b05ab45da93b006800189c501f8a8ea3f704981178e607deb31755d70
description: Product Attributes is the container component that shows product attributes in Product Configurator. The component organizes attributes by category and supports multiple display modes, including tabs, sections, and accordions. Product Attributes has no output properties and doesn’t listen to any events.
products:
  - Revenue Cloud
release: "264"
---
# Product Attributes

Product Attributes is the container component that shows product attributes in Product Configurator. The component organizes attributes by category and supports multiple display modes, including tabs, sections, and accordions. Product Attributes has no output properties and doesn’t listen to any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Product Attribute Responsibilities

- Receive `attributeCategories` data from Data Manager
- Support multiple display modes including tabs, sections, and accordions, and organize attributes by category
- Render child components and creates `attributeList` components for each category
- Publish Lightning Message Service (LMS) events and send attribute changes to Data Manager
- Fire `FlowAttributeChangeEvent` for flow integration

## Product Attributes API Name

S01\_AttributesPanel

## Input Properties

Product Attributes receives input from parent or flow components set by the customer.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| `attributes` | Array | Yes | Array of attribute categories from DataManager |
| `variant` | String | No | Display mode: "tabs", "sections", "accordions", or "scoped" |
| `categorize` | String | No | Whether to categorize attributes: "true" or "false" |
| `columns` | String | No | Number of columns: "1" or "2" |
| `uncatAttrsLabel` | String | No | Label for uncategorized attributes |
| `disabled` | Boolean | No | Disables all attribute input fields, preventing users from editing any attribute values. |
| `isApiInProgress` | Boolean | No | Whether an API call is in progress |

## Events Product Attributes Fires

Product Attributes fires Lightning Message Service (LMS) events and FlowAttributeChange events.

Product Attributes fires the LMS event shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| LMS\_EVENTS.VALUE\_CHANGE | User changes attribute value | Notify Data Manager of the changes |

Product Attributes fires the FlowAttributeChange event shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| FLOW\_ATTRIBUTE\_CHANGE | User changes attribute value | Notify flow of attribute change |