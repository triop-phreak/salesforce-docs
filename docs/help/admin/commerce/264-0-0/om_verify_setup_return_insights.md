---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3f047e5b88b012b65f01e174a4934fe2b03b5e7d401efd603455aa43cb7b31d
title: Verify Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_verify_setup_return_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_verify_setup_return_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25b8a2086ebfea49d04dce9ad6456036e1410260487a24f18930100ff78e2d95
description: After you’ve set up Return Insights, ensure that it’s been configured correctly.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Verify Setup

After you’ve set up Return Insights, ensure that it’s been configured correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Verify the data stream.
    1. Open the Data Explorer tab.
    2. Select your data space, and then select **Data Model Object** and **Sales Product Object.**
        
        ![sales product object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/setup_verify_objects.png)
2. Verify Calculated Insights.
    
    1. Select your data space, and click **Calculated Insights**.
    2. Select an insight.
    
    ![insight](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/verify_insights.png)

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")