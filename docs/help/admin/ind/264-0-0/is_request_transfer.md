---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46061f7495b81073a51eff8c25e80e59acdf5b4077dad65e8c2a8845319a811a
title: Make Up for Shortfalls with Product Transfers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_request_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_request_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba4f3afe62438701c57f98c5946ea41c4c29ad324a0a8669093ccd6759b9f915
description: Let’s say that you notice a product shortfall for one of the visits you’ve scheduled. You can request someone within the range of 50 miles (80.47 km) to 5000 miles (8047 km) to transfer some inventory to make up for the shortfall.
products:
  - Life Sciences
release: "264"
---
# Make Up for Shortfalls with Product Transfers

Let’s say that you notice a product shortfall for one of the visits you’ve scheduled. You can request someone within the range of 50 miles (80.47 km) to 5000 miles (8047 km) to transfer some inventory to make up for the shortfall.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions
                with Health Cloud or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:49.53105560340701%">
          <col style="width:50.468944396592974%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179843e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179843e69 ">To create Transfer Requests</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179843e69 ">
              <p>“View All Records” on Product Fulfillment Locations</p>
              <p>“View All Records” on
                Product Availability Projections</p>
              <p>“Create” on Product
                Transfers</p>
              <p>“Create” on Product Requests</p>
              <p>“Read” on Products</p>
              <p>“Read”
                on Locations</p>
              <p>“Read” on Addresses</p>
              <p>Run Flows</p>
              <p style="margin-bottom:0;">Manage
                Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179843e69 ">To edit Transfer Requests</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179843e69 ">
              <p>“View All Records” on Product Fulfillment Locations</p>
              <p>“View All Records” on
                Product Availability Projections</p>
              <p>“Edit” on Product Transfers</p>
              <p>“Edit” on
                Product Requests</p>
              <p>“Read” on Products</p>
              <p>“Read” on Locations</p>
              <p>“Read”
                on Addresses</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you request a product transfer, make sure your org includes the right data. See [Set Up Data for Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_set_up_data.htm&release=264.0.0&type=5 "To help your users get the most out of Intelligent Sales, make sure that your Salesforce org is set up with the right data.") and [Set Up Your Products and Inventories](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_products.htm&release=264.0.0&type=5 "Records in the Product object define your products. Product inventories are stored in the Product Item object. The Product Fulfillment Location object associates sales reps with the inventories they own and accounts they’re responsible for."). Product transfers require at least two product fulfillment locations.

1. From a visit record, go to the Products tab.
2. Click ![the action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lex_icon_action_list_item_dropdown.png) for the row with the shortfall, and click **Request Transfer**.
3. Select the location you want to request inventory from and click **Next**.
4. Select a transfer date, enter a quantity, and click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When you send someone a transfer request, that person receives a Chatter post as a notification. Chatter posts are also added when someone changes the status of a request by accepting, rejecting, or marking the request as received.