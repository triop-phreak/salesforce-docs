---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9028e7544dc77fed54e98c5042563b7457951df837ab47227822f3c46cd50f3
title: Change Subscription End Dates of Termed Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_and_renew_with_new_end_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_and_renew_with_new_end_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85a8a1cbff68a6f646331d5088e77d2bfb63b442ba8ed7daa54b2703db323408
description: Modify the subscription end date for termed assets during amendments and renewals to lengthen or shorten a subscription's term. This flexibility helps you accommodate evolving customer needs within the Revenue Cloud asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Change Subscription End Dates of Termed Assets

Modify the subscription end date for termed assets during amendments and renewals to lengthen or shorten a subscription's term. This flexibility helps you accommodate evolving customer needs within the Revenue Cloud asset lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71497e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71497e74 ">To change end dates on amendments or renewals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71497e74 ">Amend Assets and Renewal Assets permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important This feature applies exclusively to termed subscriptions. Users can’t modify terms for evergreen subscriptions.

1. From the App Launcher, find and select **Accounts**.
2. Select an asset on the Managed Assets Viewer on the Assets tab.
3. Select the termed subscription asset to amend, and click **Amend**.
4. Create an amendment quote or order.
5. On the quote line item (QLI) or order line item (OLI), adjust the subscription end date to the new end date.
6. Run the [Quote-to-Order](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_quote_and_order_features_in_revenue_cloud.htm&type=5&language=en_US) process to finalize your quote changes and convert them into an order.
7. [Assetize the order](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&type=5&language=en_US) to verify the new end date on the asset record.