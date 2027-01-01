---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302d9bc08f4c0d962bb9a8ef624afe2816a82af6b012dbe10f486dfdb94693f8
title: Enable Features for Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b904f996e9be19626271e4c5dc9d7552feee5496a8978076a83893687e71863
description: Enable these features to get started with Advanced Orders for Telesales.
release: "264"
---
# Enable Features for Advanced Orders for Telesales

Enable these features to get started with Advanced Orders for Telesales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable the features as an admin, make sure that you have the Manufacturing Foundation User permission set assigned to yourself and that you have the System Administrator profile.

1. Enable Order Capture: Exposes order capture features so that reps can track and manage orders.
    1. From **Setup**, enter Feature Settings in the **Quick Find** box, and select your cloud's node, then **Order Capture**.
    2. Turn on **Enabled**, and click **Save**.
2. Enable Assortment Cache: Stores Assortment API responses for improved performance. Available only after Order Capture is turned on.
    1. From **Setup**, enter Feature Settings in the **Quick Find** box, and select your cloud's node, then **Assortment Cache**.
    2. Turn on **Assortment Cache**.
3. Enable Optional Price Books for Orders: Enables optional price books for orders. The org permission is enabled by default with the Order Capture for Manufacturing license, but you must select this checkbox manually to activate the setting.
    1. From **Setup**, enter Order Settings in the **Quick Find** box, and then select **Order Settings**.
    2. Turn on **Optional Price Books for Orders.**, and click **Save**.
4. Enable Product Discovery Settings: Enables product qualifications and search index settings to allow runtime filtering and keyword search across authorized assortment products.
    1. From **Setup**, in the **Quick Find** box, enter **Product Discovery**, and then select **Product Discovery Settings**.
    2. Turn on **Product Discovery Settings**.