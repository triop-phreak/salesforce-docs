---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dac9bbe0be72a1c27e665577700376e66e22dd1b8503b01076ff21de0bc3bee5
title: Add Vehicle Service Processes to a Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_and_activate_connected_vehicle_service_process_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_and_activate_connected_vehicle_service_process_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4b35bc9a32d5080c3a85ecc37165e0fc27bd7053f745cc85e22f4ac375e4aa9
description: The service processes that you want to configure eligibility rules for are listed as products in Product Catalog Management. Add the service process products to a service catalog, and then define eligibility rules to determine how and for whom the service processes are visible.
products:
  - Automotive
release: "264"
---
# Add Vehicle Service Processes to a Catalog

The service processes that you want to configure eligibility rules for are listed as products in Product Catalog Management. Add the service process products to a service catalog, and then define eligibility rules to determine how and for whom the service processes are visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136528e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136528e63 ">To create a catalog:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136528e63 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

Create service process definitions from the Remote Door Lock and Unlock and Remote Notifications and Alerts templates. For Remote Ignition Control, create a service process definition. Relate an active Omniscript to each service process definition as a request form, and activate the definitions.

1. From the App Launcher, find and select **Product Catalog Management**.
2. From the Product Catalog Management app’s home page, click **Products**.
3. In the All Products list view page, verify that **Remote Door Lock and Unlock**, **Remote Ignition Control**, and **Remote Notifications and Alerts**service processes are listed as products.
4. Click **Catalogs**.
5. On the catalogs list view page, click **New**.
6. Enter these field values.
    1. Enter ServiceProcessesProductsCatalog as the name.
    2. Enter A catalog containing a suite of service process products as the description.
    3. Select **Service Process** as the catalog type.
7. Save your changes.