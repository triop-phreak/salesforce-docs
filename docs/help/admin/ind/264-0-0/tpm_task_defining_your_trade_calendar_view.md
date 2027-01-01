---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ddae2431946266eab16d9de56ff5d07f1cb3a29824d139cd325af7a55a23bec
title: Define Your Trade Calendar View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_defining_your_trade_calendar_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_defining_your_trade_calendar_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73f847c8c2908792ba6dfa7d4e3b35a197dbfb412cae3f1d08fa1bccee8d94e
description: When you access Trade Calendar for the first time, the system prompts you to define a view. You can either edit the filters included in the view or create views to adjust the data that the Trade Calendar view shows.
products:
  - Consumer Goods
release: "264"
---
# Define Your Trade Calendar View

When you access Trade Calendar for the first time, the system prompts you to define a view. You can either edit the filters included in the view or create views to adjust the data that the Trade Calendar view shows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62456e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62456e66 ">To add filter in a trade calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62456e66 ">CGCloud Key Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Trade Planning**.
2. Click ![tc](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/filter_icon.png).
3. On the filter panel, enter the start and end dates, and then add a customer.
4. To include customer sets, select **Include Customer Sets**, and to select sub accounts, select **Select Sub Accounts**.
5. Under Promotions, add the promotion phase, promotion type, and tactic type values.
6. Select the category, and then select the products that you want to include.
7. To group the promotions that the Trade Calendar view shows, use either slogan, group text, customer, or product.
    
    Don’t group promotions by customer or product if you included customer sets. If you try to group by customer or product, the customer set are automatically excluded, and the Include Customer Sets check box isn’t shown in the filter panel.
8. Select Shipment, In Store, or Promotion as the promotion dates.
9. Select Promotion Type or Phase as the promotion color.
10. Save your changes.
    
    The Trade Calendar view can show a maximum of 1,000 promotions. If the number of promotions exceeds this limit, an error message appears. To reduce the number of promotions that you want the view to show, adjust the filter settings of the view.