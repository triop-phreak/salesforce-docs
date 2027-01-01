---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9578a1f3c91808e00acd9d3d4a5e897f0c69ebd838cace8edab9ed22f0f1531
title: Create Map-Based Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_map_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_map_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e870061195b7232b9e3ec93095004c00c21ead61d9a283803db83ed1ce35d92d
description: Visualize customers on a map and plan visits for them by applying predefined filters and Key Performance Indicators (KPIs) that measure their store's performance. You can even use map-based visits to view and create visits for stores within a certain distance of your location.
products:
  - Consumer Goods
release: "264"
---
# Create Map-Based Visits

Visualize customers on a map and plan visits for them by applying predefined filters and Key Performance Indicators (KPIs) that measure their store's performance. You can even use map-based visits to view and create visits for stores within a certain distance of your location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12970e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e53 ">To create visits from the mobile app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e53 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

To create map-based visits:

1. From the Advanced User Cockpit on the Guidance card, tap **Show Tour**.
2. Tap ![Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_retail_three_dot_core.png), and then tap **Daily View**.
    
    You can see the locations of all the scheduled visits for the day on the map.
3. Tap **Find Customers**.
    
    ![Find Customers map with store filters and visit locations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_retail_map_based_visits.png)
4. Choose one or more combinations of these filters and KPIs to find stores.
    
    - Name: To find stores for a customer, provide a customer’s name.
    - Priority: To find stores based on visit priority, select a Priority filter and field.
    - Position: To find stores based on the location, choose the starting point on the map, then enter the distance within which you want to view stores.
    - To include customers with an overdue visit, turn on **Overdue Customer**.
    - To include customers with distribution issues, turn on **Distribution Issues**.
    - To include customers with out-of-stock issues during the previous visits, turn on **Out of Stock Issues**.
    - To include customers with activities, turn on **Activities**.
    - To include stores with promotions, turn on **Promotions**.
    - To exclude planned or scheduled visits of the customer, turn on **Exclude Planned Visits**.
5. Tap **Apply Filter** to highlight locations based on the selected filters.
    
    - ![Stores icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_stores.png) highlights the stores. To create a visit, tap any store and then tap **Create Visit**.
    - ![Planned Visits icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_visits.png) highlights the planned visits and numbers them based on the sequence of visits.
    - ![User Location icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_location.png) highlights your location.
6. To save these filters as favorites, tap **Save as My Favorite**.
    
    You can also remove a favorite filter by tapping **Delete My Favorite**.
7. To schedule visits from the map:
    
    - Tap ![Stores icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_stores.png), tap a store, and then tap **Create Visit**.
    - To view the best route between the stores you plan to visit and the user, tap ![Route icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_route.png). This feature doesn’t run route optimization or change the sequence of the planned visits.
    - To view the traffic in the area, tap ![Traffic icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_traffic.png).
    - To view the map on full screen, tap ![See Map icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/retail_map_switchtomap.png).