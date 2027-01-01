---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 790a1353cec2d73d3809f1c0efe7fdf787efcd31258b1ed619e033db2233750c
title: Breadcrumbs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_breadcrumbs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_breadcrumbs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3950dddc3d43d62487dc7f38183d400a74ee785e3887b2f6925f845cd480f9c
description: Breadcrumbs shows the navigation path through the product bundle hierarchy in Product Configurator. The component displays clickable breadcrumb links so users can move between levels, such as root product → option group → option. Breadcrumbs has no output properties and doesn’t listen to any events.
products:
  - Revenue Cloud
release: "264"
---
# Breadcrumbs

Breadcrumbs shows the navigation path through the product bundle hierarchy in Product Configurator. The component displays clickable breadcrumb links so users can move between levels, such as root product → option group → option. Breadcrumbs has no output properties and doesn’t listen to any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Breadcrumbs Responsibilities

- Show breadcrumbs of the current path through the bundle hierarchy
- Provide clickable breadcrumbs for users to go to a specific level
- Use an overflow menu when a bundle hierarchy has four or more breadcrumb levels
- Show the search bar when multiple searchable products exist
- Publish Lightning Message Service (LMS) navigation events to Data Manager when a breadcrumb is clicked

## Breadcrumbs API Name

S01\_BreadCrumbs

## Input Properties

Breadcrumbs accepts data from parent or flow component properties, set by users.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| navigationRoute | Array | No | Current navigation path |
| searchInfo | Array | No | Searchable products for the catalog. Shows the search bar when more than one product is available. |
| isApiInProgress | Boolean | No | Whether an API call is in progress. Locks the component while the call runs. |
| isNonBlockingEnabled | Boolean | No | Whether non-blocking mode is turned on. |

## Types of Events Breadcrumbs Fires

Breadcrumbs fires the LMS event shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| navigate | User clicks a breadcrumb link | Go to selected root product |