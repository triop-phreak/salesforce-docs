---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9107a775e3b3bd8f7bf612fc93b9c001f277706c792a3267eb0e82d9349ae9
title: Create Products for Parts and Accessories in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_products_parts_accessories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_products_parts_accessories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a0baf8e6de9221b753de5df72d3de7371411dbbc0ddbdec7033d69a949a31ef
description: Use Product records to define the parts and accessories for a vehicle. With Automotive Cloud, you can track the key details of a part, such as the part's manufacturer part number, availability and discontinued dates, and other aspects.
products:
  - Automotive
release: "264"
---
# Create Products for Parts and Accessories in Automotive Cloud

Use Product records to define the parts and accessories for a vehicle. With Automotive Cloud, you can track the key details of a part, such as the part's manufacturer part number, availability and discontinued dates, and other aspects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30485e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30485e63 ">To create Products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30485e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the relevant fields to the Product page layout that’s assigned to you.

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Enter a name for the product.
4. For Product Line Code, enter the unique code that identifies the line of products that this part is a part of.
5. For Product Category Code, enter the unique code that identifies the category of products that this part is a part of.
6. For Manufacturer Short Name, enter the name of the manufacturer who built the part.
7. For Manufacturer Part Number, enter the unique number assigned by the manufacturer to identify the part.
8. For Universal Product Code, enter the code available as part of retail product packaging.
    
    The code consists of two parts, a barcode and a unique 12-digit number.
9. For Harmonized System Code, enter the harmonized system code that’s assigned to a part used in the vehicle.
10. For Harmonized Tariff Schedule Code, enter the harmonized tariff schedule code that’s assigned to a part used in the vehicle.
    
    Harmonized System (HS) is an internationally standardized system of names and numbers to classify traded products.
11. For Availability Date, select the date from when the part is used in the vehicle or made available for sale.
12. For Discontinued Date, select the date from when the part can’t be sold or used in any vehicle.
13. Select the Environmental Protection Regulation Compliant checkbox if the product is compliant with the environmental protection regulations.
14. Select the Certified checkbox if the part that’s installed in the vehicle is certified.
15. Enter the other details as required, and save your changes.

![A product record for vehicle tires.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_bpvd_product_part_accessory.png)

#### See Also

- [_Salesforce Help_: Customize the Product Page for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_product_page_layout.htm&release=264.0.0&type=5 "Capture key information about vehicles, parts, and accessories with Product records. Configure the Product page layout to capture both types of information, vehicle definitions and part definitions.")