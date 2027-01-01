---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 122ad375601bb62dc83df11d949dfd9a586363cfb54adcf2fbe3e521acdf76e0
title: Create Visits for Tours (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_visit_creation_from_tours.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_visit_creation_from_tours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35746e0f3793ab14f2c30d1d30d9e409f0547719e1906896020fd2a6cbff6126
description: When you create tours (by using tour templates or routes), you can manually add visits to the tour that aren’t derived from the route. Assigned visits are shown in the related list of the tour. You can create visits for multiple accounts. When you create a tour from a route, the system creates a corresponding visit for each customer in the route and associates the visit with the tour (by using the route).
products:
  - Consumer Goods
release: "264"
---
# Create Visits for Tours (Enhanced Model)

When you create tours (by using tour templates or routes), you can manually add visits to the tour that aren’t derived from the route. Assigned visits are shown in the related list of the tour. You can create visits for multiple accounts. When you create a tour from a route, the system creates a corresponding visit for each customer in the route and associates the visit with the tour (by using the route).

### Required Editions

To map visits to a tour, the user’s default location must be set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82766e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82766e49 ">To manage visits for tours:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82766e49 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Tours**.
2. Select the tour.
3. Click **Create Visit**.
4. Select the visit template.
    
    Visit templates must be of the same sales org as the sales org of the user. The default visit template is the visit template of the tour.
5. Enter the customer name or find the customer by using one of these filters:
    - Account Name
    - Customer Number
    - Shipping Street
    - Shipping Zip/Postal Code
    - Shipping State/Province
    - Shipping City
    - Priority
    - Class of Trade
6. Click **Add**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important To automatically refresh route customers in the related list of routes, make sure that the Lighting Web Security is enabled in the org and add the Auto Refresh Route and Tour Related List Lightning Web Component by using the app builder.
7. Save your changes.
    
    The visit duration is set based on the duration field setting at the Tour level.

#### See Also

- [Refresh Component Data with RefreshView API](https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview.html)
- [Enable Lightning Web Security in an Org](https://developer.salesforce.com/docs/platform/lwc/guide/security-lwsec-enable.html)
- [Add Customers (Stores) to Routes](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customers_route.htm&type=5&language=en_US)