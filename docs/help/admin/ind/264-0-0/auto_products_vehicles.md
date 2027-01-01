---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceaafb8149fdbb766b90b74444614f342e0196ad89313748de3d727ef8ff077d
title: Create Products for Vehicle Models in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_products_vehicles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_products_vehicles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75a33465d685ec531bdbb3cc3ecd483fdefd122d0ee31bf0a9e7295fcc0f50a2
description: Specify the make and model details of vehicles with Product records. Use Automotive Cloud to track the key details of a vehicle’s make, model, trim, version, and brand.
products:
  - Automotive
release: "264"
---
# Create Products for Vehicle Models in Automotive Cloud

Specify the make and model details of vehicles with Product records. Use Automotive Cloud to track the key details of a vehicle’s make, model, trim, version, and brand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50840e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50840e63 ">To create Products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50840e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the relevant fields to the Product page layout that’s assigned to you.

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Enter a name for the product.
4. Select the business brand associated with the vehicle.
5. Enter the make name of the vehicle. For example, Neo Civic.
6. Enter the model name of the vehicle. For example, Neo Civic CD4.
7. Enter the trim levels supported by the vehicle model. For example, DX, GT, LS.
8. Enter the version name associated with the vehicle model. For example, Limited Edition, Special Edition.
9. Enter the year when the model was launched. For example, 2021.
10. Enter the other details as required, and save your changes.

![A product record for a vehicle model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_bpvd_product_vehicle.png)

#### See Also

- [_Salesforce Help_: Customize the Product Page for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_product_page_layout.htm&release=264.0.0&type=5 "Capture key information about vehicles, parts, and accessories with Product records. Configure the Product page layout to capture both types of information, vehicle definitions and part definitions.")