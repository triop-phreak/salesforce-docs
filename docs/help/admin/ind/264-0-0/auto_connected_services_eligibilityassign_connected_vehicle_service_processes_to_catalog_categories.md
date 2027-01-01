---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d277cc17064905699fb07873333b95dd3a79bd9dc8ea7a50070e0e9224080f50
title: Assign Connected Vehicle Service Processes to Catalog Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilityassign_connected_vehicle_service_processes_to_catalog_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilityassign_connected_vehicle_service_processes_to_catalog_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f603da20368c4f3ebdae7331ae64dd4cc2e6b42e5012b77907a9022e9372c564
description: Group the service process products in your service catalog. Create catalog categories for service process products based on the service agent groups that the products are relevant for. Organize your service processes by assigning them to catalog categories.
products:
  - Automotive
release: "264"
---
# Assign Connected Vehicle Service Processes to Catalog Categories

Group the service process products in your service catalog. Create catalog categories for service process products based on the service agent groups that the products are relevant for. Organize your service processes by assigning them to catalog categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48784e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48784e63 ">To assign service processes to catalog categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48784e63 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Click **Catalogs**.
3. On the catalogs list view page, click **ServiceProcessesProductsCatalog**.
4. Click **Categories**.
5. Click **Create Category**.
    1. For name, enter Customer Engagement.
    2. Enter a description.
    3. Save your changes.
6. Similarly, create a category with the name Emergency Assistance to group service processes such as Remote Door Lock and Unlock and Remote Ignition Control.
7. From the App Launcher, find and select **Product Catalog Management**.
8. Click **Catalogs**.
9. On the catalogs list view page, select **ServiceProcessesProductsCatalog**.
10. Click **Categories**.
11. In the Categories section, click **Customer Engagement**.
12. On the Category page, click **Related**.
13. In the Products section, click **Assign Products**.
14. Find and select the **Remote Notifications and Alerts** service process product.
15. Click **Next**.
16. Save your changes.
17. Repeat steps 11–16 to assign the Remote Door Lock and Unlock and Remote Ignition Control service process products to the Emergency Assistance category.