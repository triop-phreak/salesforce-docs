---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62525a6b5c9300f4a6a87b1916ba7abe1fbeab299cc9efc96bc8c49be8d68caa
title: Media Plan Customizations with Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_lab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_lab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c24a67f3906772bfd4ab309ef7951170a33fe0c99fcb6e43bf7f52785cff4d3
description: Admins can decide which columns are displayed on the Ad Placement table in media plans. Admins can remove one or more default columns that display information which isn't relevant to media planners or sales reps of the company. Or, the admin can add columns to display information that's unique to the company.
products:
  - Media
release: "264"
---
# Media Plan Customizations with Lightning App Builder

Admins can decide which columns are displayed on the Ad Placement table in media plans. Admins can remove one or more default columns that display information which isn't relevant to media planners or sales reps of the company. Or, the admin can add columns to display information that's unique to the company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

The Ad Placement table on a media plan is a Lightning App Builder component named Media Plan Grid. The component is available on Quote Record Page and enables admins to add or remove standard and custom fields from these objects:

- Ad Quote Line
- Ad Space Specification
- Media Channel
- Product
- Quote Line Item

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example The media planners and sales reps at Gotham Media don't want to see the unique line item number of each ad placement in a media plan but want to see the whether an ad product is end of life soon. To meet these requirements, the admin has removed the Line Item Number field of Ad Quote Line and added the End of Line Date field of Product on the Media Plan Grid component.