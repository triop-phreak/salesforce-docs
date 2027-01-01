---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c8af0f38237c6425bb60f9b652004b631575dcdab0d4acb86eb1f394ab3b6db
title: Create Data Mapping for Return Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_data_mapping_return_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_data_mapping_return_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c5762a88a6532e8bfd6aee0d31f090c9a56aa90112ec3ed0dc9ddbc3324c691
description: The next step in setting up return insights is mapping your Sales Order product data.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create Data Mapping for Return Insights

The next step in setting up return insights is mapping your Sales Order product data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Set up data streams for your organization.

1. Go to your new data stream.
2. In the Data Mapping section, click **Start**.
3. Click **Select Objects**. If the objects aren’t visible [enable the objects in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US)
4. Search for Sales Order Product, and then click the **Plus button (+)**.
5. Click **Done**.
6. Map your fields. Some fields are mapped by default. Don’t edit these fields.
    1. From the order item summary, click **Order Product Summary ID**.
    2. From the sales order product, select **Sales Order Product**. If you don’t see the entity, expand the Unmapped section.
7. Repeat step 6 for these fields.
    1. Product ID → Product
    2. Quantity Returned → ProductReturnQuantity
    3. Quantity Net Ordered → AvailableQuantity
    4. TypeCode → SalesOrderProductSubType
8. Save your work. A success message shows when the process completes, which can take a few minutes.

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")