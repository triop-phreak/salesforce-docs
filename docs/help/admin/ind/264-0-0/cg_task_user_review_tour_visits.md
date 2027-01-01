---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6f06b58b6aebf6e28eb7b999d2d30a7ff075a3de9f1b576f376b57084d49e9
title: Review Tour Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_review_tour_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_tour_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b586f06cb118761f290812ab8f3bd7729eb58a14b3813ff2fb35ffac8cc5f51
description: View customer location details with the route and traffic information on the map for visits of the tour.
products:
  - Consumer Goods
release: "264"
---
# Review Tour Visits

View customer location details with the route and traffic information on the map for visits of the tour.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6288e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6288e60 ">To review visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6288e60 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>

          </tr>
        </tbody>
      </table>

You must have a tour with at least one delivery visit that isn’t Canceled or Abandoned.

1. To view the list of all associated visits for the tour with the visit location on the map, tap **View Visits** on the Your Visits card.
    
    The app shows visit details such as customer name and address of the store, visit time, number of delivery documents or orders, and the location pin for each visit.
2. To view the store address and location on the map along with the distance from the driver’s current location, tap ![Visit Location Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/retail_map_visits.png).
3. To view a route for the tour, tap ![Tour Route Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/retail_map_route.png).
4. To view traffic information during the visit, tap ![Traffic Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/retail_map_traffic.png).

The app shows only the visits of the type Delivery that aren’t in the Canceled or Abandoned status.

#### See Also

- [Considerations for Tours at Start-of-Day in Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_validations_tours_mobile_app.htm&release=264.0.0&type=5 "Keep these considerations in mind when you as a delivery driver or van sales driver carry out the start-of-the-day activities for a tour on the Consumer Goods offline mobile app.")