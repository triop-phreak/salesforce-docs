---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a07b775a74bcb947a6b57fbc47c92f221d3d5ac274472cbd771220850145e29d
title: Specify Default Output Record Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_create_defaultoutput.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_defaultoutput.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0121337bf32cea553ad5b439f78b8caaed3da85d1460d3814bc2d2ab015a426
description: To create more comprehensive, detailed output records, specify default field values for the records that the visit plan creates in Salesforce Maps Advanced.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Specify Default Output Record Values

To create more comprehensive, detailed output records, specify default field values for the records that the visit plan creates in Salesforce Maps Advanced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. In the dataset wizard, under Event, select the fields and corresponding values that you want output records to have by default after reps generate routes.
    
    ![Event page showing Subject field equals "Store Visit" as default field value for output records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/dataset7.png)
2. Click **Next**.
    
    The object, field, and dates that represent promotional windows appear in the dataset wizard.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example

The custom output object for your visit plan is based on the Consumer Goods Visit object. When reps generate routes, the output is visits. For output records, you specify the default value of Call Type to Visit and Status to Planned.