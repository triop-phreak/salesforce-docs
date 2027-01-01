---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2644b6d0afbea8089335617a37bc5a97340e5d0333bdece5231ed2e6d76cad9
title: Revenue Scheduling Support for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_product_boolean.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_product_boolean.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c50ad370d2d785b2efd406d35885a02318ebc29f2a821414593c7569897a4206
description: Sales teams can only generate revenue schedules for products that have revenue scheduling enabled. If revenue scheduling isn't enabled for a product, sales teams can't generate revenue schedules for opportunities that consist of the product. To help sales teams save time, admins can automate the process of turning on revenue scheduling for new and existing products.
products:
  - Media
release: "264"
---
# Revenue Scheduling Support for Products

Sales teams can only generate revenue schedules for products that have revenue scheduling enabled. If revenue scheduling isn't enabled for a product, sales teams can't generate revenue schedules for opportunities that consist of the product. To help sales teams save time, admins can automate the process of turning on revenue scheduling for new and existing products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

Admins can use resources such as Apex, flows, and sObject REST API calls to automate the process of setting the value of the CanUseRevenueSchedule field to True for Product records that support revenue scheduling.

#### See Also

- [_REST API Developer Guide_ : sObject Basic Information](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)
- [_Apex Developer Guide_: Writing Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_writing.htm)
- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)