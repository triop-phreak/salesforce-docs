---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa7beb48857f17c8a75d519f597f3ff8366aef118c1225786d64c3965e34216
title: Create Product Related Materials in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_product_related_material.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_product_related_material.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc025005b1de0457c95678e0e4c0c1f57ee4018f1ba616e0e3805031125dd551
description: An automotive company procures its parts and components from various suppliers, and maps these components to the specific vehicle variant product that they sell. If the same component is used in different car variants, the quantity requirements are different along with the lead time required to produce each component. The automotive company can maintain a bill of materials to track the list of components required to create a single vehicle. Use Product Related Material records to document these details.
products:
  - Automotive
release: "264"
---
# Create Product Related Materials in Automotive Cloud

An automotive company procures its parts and components from various suppliers, and maps these components to the specific vehicle variant product that they sell. If the same component is used in different car variants, the quantity requirements are different along with the lead time required to produce each component. The automotive company can maintain a bill of materials to track the list of components required to create a single vehicle. Use Product Related Material records to document these details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61763e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61763e63 ">To create product related materials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61763e63 ">
              <ul>
                <li>Automotive Foundation User permission set</li>

                <li>Read, Create permission on Product Related Material</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Create supplier products, such as front suspensions or brakes.
    1. From the App Launcher, find and select **Products**.
    2. Click **New**.
    3. Enter a name.
    4. Select Product Purpose as **Sell**.
    5. Select the **Active** checkbox.
    6. Save your changes.
2. Create final products, such as a vehicle model.
    1. From the App Launcher, find and select **Products**.
    2. Click **New**.
    3. Enter a name.
    4. Select Product Purpose as **Plan**.
    5. Select the **Active** checkbox.
    6. Save your changes.
3. Map the component with the final product.
    1. From the App Launcher, find and select **Product Related Materials**.
    2. Click **New**.
    3. Enter a name.
    4. Select a product.
    5. Select a product component.
    6. Enter the quantity per product unit.
    7. Enter the minimum eligible quantity.
    8. Enter the lead time.
    9. Select the lead time unit of measure.
    10. Select the **Active** checkbox.
    11. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example You can create Product Related Material records to store data about multiple levels of component requirements. Here’s an example.

Record 1

- Product: Neo Civic LS
- Product Component: 6 Inch Tyres
- Quantity Per Product Unit: 5
- Minimum Eligible Quantity: 4
- Lead Time: 1 month

Record 2

- Product: 6 Inch Tyres
- Product Component: Rubber Tube
- Quantity Per Product Unit: 2
- Minimum Eligible Quantity: 1
- Lead Time: 1 week

Record 3

- Product: Rubber Tube
- Product Component: Rubber Sheet
- Quantity Per Product Unit: 1
- Minimum Eligible Quantity: 1
- Lead Time: 1 week

![Product related materials showing up as installed parts and accessories on a Vehicle record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_bpvd_product_related_materials.png)

The Installed Parts and Accessories related list on a Vehicle record page layout derives information from the Product Related Material records. All parts and accessories that are used in the base configuration of a specific vehicle are displayed along with their quantity.