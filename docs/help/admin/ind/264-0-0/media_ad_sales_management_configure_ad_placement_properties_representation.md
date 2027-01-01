---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a191b303dc3472efe858a4a0f981abd91ff0a197282bbc797d4edbeaf1515380
title: How Media Properties are Represented in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_properties_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5b901c946e6da567b370418f6e1cce0f68a62969a71c929d2620941afd63bce
description: Publishers can serve advertisements to their customers on media properties in various forms and sizes. Capture key information about the different media properties on which your company serves ads and the various attributes that define the placement and sizing of the ads on the media properties.
products:
  - Media
release: "264"
---
# How Media Properties are Represented in Advertising Sales Management

Publishers can serve advertisements to their customers on media properties in various forms and sizes. Capture key information about the different media properties on which your company serves ads and the various attributes that define the placement and sizing of the ads on the media properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

  
| Business Requirement | Example | Action |
| --- | --- | --- |
| A publisher serves advertisements across multiple media properties. | Gotham Media serves ads on two media properties, website and app. | Create Media Channel records for each media property. |
| A publisher serves ads on specific spaces on their media properties. | Gotham Media serves ads on the home page of their website. | Create Ad Space Specification records for each media property location where advertisements are served. |
| A publisher serves multiple ads on an ad space. | Gotham Media serves two different adds on an ad space. | Create Ad Space Group Member records to associate each parent ad space with the child ad spaces. |
| A publisher serves ad creatives of specific dimensions on their media property. | Gotham Media serves ads of dimensions such as 160 by 600 pixels and 468 by 60 pixels. | Create Ad Creative Size Type records for each of the dimensions in which ads are served. |
| A publisher serves ad creatives of specific dimensions on designated ad spaces. | Gotham Media serves 160 by 600 pixel ads on their website home page and 468 by 60 pixel ads on their website's logout page. | Create Ad Space Creative Size Type records to associate the ad creative dimensions with the designated ad spaces. |