---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c443fb69113a175fda4403e4ba252479f8f7b909d12786cbf4c8fc87c5513cbe
title: New and Changed Commerce LWR Store Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_lwr_store_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_lwr_store_components.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a4a3f22c86b774c252c50fff2a08f661d47bc228a6cc5b080527abeb9833007
description: Build richer, more dynamic storefront experiences with Lightning Web Runtime (LWR) store components. New components improve the user experience by providing merchandisers with greater customization options for streamlining workflows. Updated components support enhanced accessibility, flexible layouts, and additional configuration settings.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Commerce LWR Store Components

Build richer, more dynamic storefront experiences with Lightning Web Runtime (LWR) store components. New components improve the user experience by providing merchandisers with greater customization options for streamlining workflows. Updated components support enhanced accessibility, flexible layouts, and additional configuration settings.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions.

## New Component

If the advanced cart management feature is enabled, these new components support more flexible layouts to support multiple carts in your B2B Commerce Store. This feature isn't enabled by default. To turn it on, contact your Salesforce account team. See [Multiple Cart Management](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_multicart.htm&language=en_US).

 
| Component | Description |
| --- | --- |
| Cart Card | Shows the cart summary and cart options. |
| Cart Collaborator Count | Shows the total number of collaborators who have access to the cart. |
| Cart Container | Adds a container for the Cart List page. Provides slots for the heading, new cart button, and cart list tabs. |
| Cart Detail | Shows the cart details. |
| Cart Processing Status | Shows the status of cart operations and helps users abort an active operation. |
| Cart List | Shows carts in a list view. Includes empty state, error state, and cart card repeater. |
| Cart Lock Status | Shows cart lock status during cart collaboration and on the Cart Detail page, shows the user who is checking out the cart. |
| Cart Menu | Helps buyers view and access their carts. |
| Cart Options | Adds a dropdown with cart actions: edit, set as default, and delete. |
| Cart Share Status | Shows whether the cart is private or shared. |
| Cart Processing Status | Shows the status of cart operations and lets users abort an active operation. |
| Create Cart Button | Shows a button to create a cart. |
| Status Pill | Shows a small, reusable label that shows a short tag at a glance. For example, use it to tag a cart as Default. |
| Shared Cart Activity | Shows a log of collaborator actions on shared carts. |

## Changed Components

 
| Component | Description |
| --- | --- |
| Multiple Carts List (Deprecated) | The component is now deprecated. |
| Multiple Carts Detail (Deprecated) | The component is now renamed as Cart Detail. |
| Multiple Carts Container (Deprecated) | The component is now renamed as Cart Container. |
| Multiple Carts Menu (Deprecated) | The component is now renamed as Cart Menu. |

#### See Also

- [_Salesforce Help_: Advanced Cart Management](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&language=en_US)