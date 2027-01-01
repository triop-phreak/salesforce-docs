---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629a3cd99aef65165a97694e7a1806b8deaef58bfbbc635e3c86245f5d6dabd8
title: Set Up Records and Pricing for Linear Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_pricing_setup_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_pricing_setup_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11fd28967a99faa43d73a630aadfdc7b123ae439d6da6feb491ebde35be2f9e9
description: Add products, classifications, catalogs and categories, and price books for pricing linear media products.
products:
  - Media
release: "264"
---
# Set Up Records and Pricing for Linear Media Products

Add products, classifications, catalogs and categories, and price books for pricing linear media products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

For more information information on adding products, see: [Ad Products and Services in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products.htm&type=5&language=en_US) and [Price Your Product Portfolio in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing.htm&type=5&language=en_US).

Here are the details of the attribute definition that you must create for ad product pricing model for linear:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87083e75">Attribute Definition Configuration</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87083e78">Related Picklist</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87083e81">Related Attribute Picklist Values</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87083e75 ">
            <ul>
              <li>Name: Rate Type</li>

              <li>Label: Pricing Model</li>

              <li>API name: RateType</li>

              <li>Data type: Picklist</li>

              <li>Code: ADS-RATE-TYPE</li>

              <li>Active: Yes</li>

            </ul>
          </td>

          <td data-label="Related Picklist" class="slds-cell-wrap" style="vertical-align:top;" headers="d87083e78 ">
            <ul>
              <li>Name: Rate Type</li>

              <li>Data type: Text</li>

              <li>Status: Active</li>

            </ul>
          </td>

          <td data-label="Related Attribute Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d87083e81 ">
            <ul>
              <li>Name: Per Spot</li>

              <li>Code: Per Spot</li>

              <li>Abbreviation: Per Spot</li>

              <li>Display value: Per Spot</li>

              <li>Value: Per Spot</li>

              <li>Status: Active</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Create a product classification for linear media products, as shown in this example:

- Name: LinearTV Spec
- Code: LINEAR\_TV\_SPEC
- Status: Active

For more information, see [Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&type=5&language=en_US).

Create a catalog for linear media products, as shown in this example:

- Name: Linear TV
- Code: ASM\_LINEAR\_TV
- Status: Active

For more information, see [Create a Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US).

Create a category for linear media products, as shown in this example:

 
| Name | Code |
| --- | --- |
| Programs | LINEAR\_PRG |
| Events | LINEAR\_EVT |
| Time Range | LINEAR\_TIME |

For more information, see [Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&type=5&language=en_US).

Create products as shown in this example:

- | Product Name | Product Code | Product Family | Product Specification | Category |
    | --- | --- | --- | --- | --- |
    | Top Chef | TOP\_CHEF | Linear TV | LinearTV Spec | Programs |
    | Sports Tonight | SP\_TONIGHT | Linear TV | LinearTV Spec | Programs |
    | Cricket World Cup | CR\_WC | Linear TV | LinearTV Spec | Events |

For more information, see [Create Products and Product Bundles in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&type=5&language=en_US).

Create a price book entry as shown in this example:

  
| Product | Pricing Model | List Price |
| --- | --- | --- |
|   |   |   |
| Top Chef | One Time | 30$ |
| Sports Tonight | One Time | 50$ |
| Cricket WorldCup | One Time | 30$ |

For more information, see [Manage Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_landing_page.htm&type=5&language=en_US).

Configure ad space specifications to check available ad slots within a specific program or time slot on a media channel. These specifications include details such as day part, media content, run type, and start time and end time. Set up these records:

- Media Channel
- Ad Creative Sizes
- Ad Space Specification

Create rate cards to determine the price of a linear product based on Ad spaces, creative size, and other item details. Configure rate cards to reflect different prices based on date ranges or days of the week. Make sure that the validity columns are used to pick the correct price version. For daily calendar types, define rates based on the specific day (for example, Monday vs. Tuesday). Here’s an example:

     
| Ad Space Spec | Creative Size | Break Position | Valid From | Valid To | Unit Rate |
| --- | --- | --- | --- | --- | --- |
| TopChef\_KCBS\_MF\_1PM | 30 sec | First | 8/01/2025 | 8/31/2025 | $40.00 |
| SportTonight\_CBS\_EVER\_9PM | 10 sec | None | 8/01/2025 | 8/31/2025 | $20.00 |
| Cricket\_WC\_English\_Live | 20 Seconds | Last | 10/01/2025 | 10/31/2025 | $50.00 |

Here’s an example for the rate card with day part and the day of the week:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">TopChef_KCBS_MF_1PM</td><td class="slds-cell-wrap" style="vertical-align:top;">30 sec</td><td class="slds-cell-wrap" style="vertical-align:top;">Last</td><td class="slds-cell-wrap" style="vertical-align:top;">Afternoon</td><td class="slds-cell-wrap" style="vertical-align:top;">Monday</td><td class="slds-cell-wrap" style="vertical-align:top;">$40.00</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">TopChef_KCBS_MF_1PM</td><td class="slds-cell-wrap" style="vertical-align:top;">30 sec</td><td class="slds-cell-wrap" style="vertical-align:top;">Last</td><td class="slds-cell-wrap" style="vertical-align:top;">Afternoon</td><td class="slds-cell-wrap" style="vertical-align:top;">Tuesday; Wednesday</td><td class="slds-cell-wrap" style="vertical-align:top;">$38.00</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">TopChef_KCBS_MF_1PM</td><td class="slds-cell-wrap" style="vertical-align:top;">30 sec</td><td class="slds-cell-wrap" style="vertical-align:top;">ALL</td><td class="slds-cell-wrap" style="vertical-align:top;">ALL</td><td class="slds-cell-wrap" style="vertical-align:top;">Thursday - Saturday</td><td class="slds-cell-wrap" style="vertical-align:top;">$39.00</td></tr></tbody></table>