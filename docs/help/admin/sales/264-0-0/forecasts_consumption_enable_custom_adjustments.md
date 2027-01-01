---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abbf4db292a8245c2b839b98c7110dfaebd431465875d42cdb3fd727a1cb69ba
title: Enable Custom Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_enable_custom_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_enable_custom_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb7a0c2e11f4c56ba69301f8a3eee6c040450290c7fb165cb59e9594cd5b3b05
description: Let forecast users configure adjustments based on the total value for upcoming periods. To enable custom adjustments on a measure column, you must first enable adjustments on that measure column.
products:
  - Sales Cloud
release: "264"
---
# Enable Custom Adjustments

Let forecast users configure adjustments based on the total value for upcoming periods. To enable custom adjustments on a measure column, you must first enable adjustments on that measure column.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. In the Available Consumption Forecast Types section, click **Add a Forecast Type** or open the forecast type in which you want to enable custom adjustments.
3. In the Define What You Want to Measure section, open the measure column for which you want to enable custom adjustments.
4. Select **Allow user adjustments** and then select **Allow custom adjustments based on the total value**.
5. Select the DMO and field that contains the total value.
6. Click **Save**, and **Save & Close**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_warning.png)
    
    Warning
    
    Disabling custom adjustments deletes the total value details on which custom adjustments are based.