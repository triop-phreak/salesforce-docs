---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b33b0996ea944ffc097e107b3002ef43a1911f258387da897bac048f5cc5e5a
title: Give Users Access to Consumption Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_forecasts_consump_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e59a6496ca261d89c833691757559b8753f6e026df3a113a59f6e3427971b3d
description: Give your users access to the Consumption Forecasting feature by assigning a permission set license and permission set to them. With this license, users can view and interact with consumption-based forecast types.
products:
  - Sales Cloud
release: "264"
---
# Give Users Access to Consumption Forecasting

Give your users access to the Consumption Forecasting feature by assigning a permission set license and permission set to them. With this license, users can view and interact with consumption-based forecast types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, with Sales and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Users**.
2. Click the user that you want to assign the permission set to, and then click **Edit**.
3. Enable **Allow Forecasting** and click **Save**.
4. In the Permission Set License Assignments related list, select **Edit Assignments**.
5. Enable **Salesforce Forecasting** and click **Save**.
6. In the Permission Set Assignments related list, select **Edit Assignments** and then add **Forecast on Any Business Model**.
7. Save your changes.