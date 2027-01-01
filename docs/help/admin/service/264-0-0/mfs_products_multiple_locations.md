---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7781b42fddcc1e195dedc557eb8e2da773f92e934cb992244a93adee72c4102
title: Set Up Multiple Inventory Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_products_multiple_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_products_multiple_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0536768b41a56bedcb7b603867facc7dcb7656e23036e3fe48f39e8eb3c1fb97
description: By default, all products consumed for a work order or work order line item come from the same location. However, you can let mobile workers log product consumption from multiple locations. You might want to do this when, for example, workers provide services to multiple vendors or want separate inventories for different types of work.
products:
  - Field Service
release: "264"
---
# Set Up Multiple Inventory Locations

By default, all products consumed for a work order or work order line item come from the same location. However, you can let mobile workers log product consumption from multiple locations. You might want to do this when, for example, workers provide services to multiple vendors or want separate inventories for different types of work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122719e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122719e78 ">To update page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122719e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122719e78 ">To update connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122719e78 ">
              <p>Customize Application</p>
              <p>AND either</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage
                Connected Apps</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable multiple inventory locations in the connected app.
    1. From Setup, enter Connected Apps in the Quick Find box, then select **Connected Apps**.
    2. Click **Salesforce Field Service for iOS** or **Salesforce Field Service for Android**.
    3. Scroll to the custom attribute list, and click **New**.
    4. Enter the attribute key ENABLE\_MULTIPLE\_LOCATIONS.
    5. To enable consuming parts from multiple locations, enter the attribute value TRUE.
        
        When this setting is enabled, users see the following locations for product items in their search results.
        
        - Locations that belong to the same hierarchy as the user’s own location
        - Locations that are associated with a work order on the user’s schedule
        - Locations that are associated with the user’s service territory
2. Create a parent location.
    1. From the App Launcher, find and open **Locations**.
    2. Click **New**.
    3. Enter the details for your new location.
        
        - For Location Name, enter a name for your location.
        - For Location Type, select which type of location it is.
        - For Time Zone, select the time zone that the location is in.
        - Select **Inventory Location** and **Mobile Location**.
        - Optionally, enter a description and driving directions for the location.
    4. Click **Save**.
3. Create child locations.
    1. From the App Launcher, find and open **Locations**.
    2. Click **New**.
    3. Enter the details for each new location. For Parent Location, select the location that you created.
    4. Click **Save**.
        
        ![Create at least one child location.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_child_locations.png)
4. Create consignment locations. A consignment location represents an inventory location at the site of a work order or work order line item. For example, you can use a consignment location for parts shipped directly to a work site.
    1. From the App Launcher, find and open **Locations**.
    2. Click **New**.
    3. Enter the details for your new location. Select **Inventory Location** so that parts can be stored there.
        
        ![Create consignment locations for work sites.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_consignment_location.png)
    4. Click **Save**.
5. Create product items for the consignment location.
    1. From the App Launcher, find and open **Product Items**.
    2. Click **New**.
    3. Enter the details for your new product item.
        
        ![Create product items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_create_product_item.png)
        
        - For Product Name, select a product.
        - For Location, select the consignment location that you created.
        - For Quantity on Hand, select the number of products available at that location.
        - Optionally, select a Quantity Unit of Measure and enter the product's serial number.
    4. Click **Save**.
6. Create cross-border locations. A cross-border location represents an inventory location that belongs to a specific service territory.
    1. Add the Service Territory Locations related list to the Service Territory layout.
        
        - From the Object Manager, enter Service Territory in the Quick Find box, and select **Service Territory**.
        - Select **Page Layouts**.
        - Select **Service Territory Layout**.
        - Drag **Service Territory Locations** under Related Lists.
        - Click **Save**.
    2. Add a location to a service territory.
        
        ![Create a service territory location.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_create_st_location.png)
        
        - From the App Launcher, find and open **Service Territory**.
        - Select the service territory that you want to add a location to.
        - Click **Related**.
        - Next to Service Territory Locations, click **New**.
        - Select a location.
        - Click **Save**.

- For the setup to take effect, have each user log out and log back.
- Consuming product items from multiple locations is a beta feature. Up to 10 hierarchical locations or cross-border locations are supported, with a maximum of 1,000 product items for each location.
- When a location is associated with a service resource, only direct parent-child locations are supported. Grandchild locations are not supported.
- When a location is associated with a work order or a service territory location, parent-child relationships aren't used.
- Child locations of consignment locations and cross-border locations aren’t available in the app.
- To make a location available in the inventory tab in the app, select **Mobile Location**.
- For cross-border locations, don't select the Mobile Location field. When the Mobile Location field is selected, the location isn’t available in the app.