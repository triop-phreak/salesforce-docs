---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecea5413074fea23fe8782c79c4a34ac5fc73da02b82a031da0e2e006a71b39f
title: Link Products to the Internal Organization Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_link_products_to_iou.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_products_to_iou.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2ead8e182f5a257be5ad9d21e23ba0a667774beda03ce403ab217150302eecd
description: Associate products with an internal organization unit to define market-specific sales strategies and availability.
release: "264"
---
# Link Products to the Internal Organization Unit

Associate products with an internal organization unit to define market-specific sales strategies and availability.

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

1. From the App Launcher, find and select **Product Internal Organization Units**.
2. Click **New**.
3. Select an internal organization unit.
4. Select the product to link to the internal organization unit.
5. Select the lifecycle phase and other market-specific details.
6. Select the **Qualified** checkbox to indicate that this product is qualified and eligible for discovery within the selected internal organization unit.
    
    This checkbox is used when filtering products through discovery APIs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)
    
    Note Products without an active qualified status are excluded from the dynamic proposal list when reps browse catalog items on the order entry grid.
7. Save your changes.