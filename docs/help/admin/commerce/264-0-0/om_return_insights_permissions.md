---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5b52c211819c0a959c31c59d1c515cc6c2db81aa05945595b471605e65a9fdd
title: Configure Return Insights Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_insights_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3756479518de5c342ea918e14c8933d935e558f7cd47d5c654766f341ba7e55c
description: Before starting the return insights setup, enable the appropriate permissions for users and admin.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Return Insights Permissions

Before starting the return insights setup, enable the appropriate permissions for users and admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Permission Sets**.
2. Select the Data Cloud Salesforce Connector permission set.
3. In the Apps section, select **Object Settings**.
4. Select **Order Summaries**.
5. Click **Edit**.
6. Enable Read and View All Records permissions for the object and Read Access for every field.
7. Click **Save**.
8. Repeat steps 4 through 7 for the objects Order Delivery Methods, Orders, and Products.

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")