---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 182bada81bea39d928adc08cdd2c69a9ea7d3b261ca681406bdc43a6919de8e0
title: Considerations for Working with Ad Availability View Configuration Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6022305d36b5239c0622c54b2c0e95dbe40cb57065cc357feb9ec91bdbcdbb98
description: There are a few things that you must keep in mind while working with Ad Availability View Configuration records to ensure that you are able to make the most of the customization choices provided with the records.
products:
  - Media
release: "264"
---
# Considerations for Working with Ad Availability View Configuration Records

There are a few things that you must keep in mind while working with Ad Availability View Configuration records to ensure that you are able to make the most of the customization choices provided with the records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

- You can't use fields from custom objects in the JSON of the Configuration Value field.
- You can't add a custom value in the Configuration Key field and you must only use the restricted set of configurations keys provided.
- The pages, components, tabs, modals, and buttons whose configuration are driven by Ad Availability View Configuration records also have a fallback configuration in case if you deactivate or delete a record.
- You have to manually create the default Ad Availability View Configuration records if you delete them and then want to reinstate them.