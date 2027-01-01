---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34534eea5ec69f787d842a9387e724ba953e504b9d2deed992c686f249f4905
title: Enable High Scale Orders for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_high_scale_order_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_high_scale_order_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0dbeb9adc8f46e287ff593ae89d1c6a99764847173bdb5f8f982f8718e6d153
description: Starting in Summer ’24, if you use the Commerce Setup Assistant to set up a new B2B or D2C store created with the LWR template, high-scale order ingestion (HSOI) is enabled by default. For existing stores, you can manually enable HSOI by enabling Enhanced Commerce Orders.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable High Scale Orders for B2B Stores

Starting in Summer ’24, if you use the Commerce Setup Assistant to set up a new B2B or D2C store created with the LWR template, high-scale order ingestion (HSOI) is enabled by default. For existing stores, you can manually enable HSOI by enabling Enhanced Commerce Orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you imported orders before enabling Enhanced Commerce Orders, delete and reimport the order and related entities.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, find and select **Order Settings**.
3. Turn on **Enable Orders** and **Enable Enhanced Commerce Orders**, and click **Save**.