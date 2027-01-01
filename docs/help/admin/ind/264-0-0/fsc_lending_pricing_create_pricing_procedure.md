---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69d9953a8e7dcfb02cfed221739372b54b9a10fb74d546d0f040ec4fe3d604fb
title: Create Pricing Procedure for Salesforce Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_create_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_create_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2b2c5dd8d1d5f3cd16ff28e2a6d0ee2e47ed86d5665a50cebaf21e882350e61
description: Pricing procedures are customizable, ordered stacks of pricing elements that are used to calculate the final net price of a product using the Pricing Procedure Builder. Create a pricing procedure and add elements.
products:
  - Financial Services
release: "264"
---
# Create Pricing Procedure for Salesforce Pricing for Digital Origination for Lending

Pricing procedures are customizable, ordered stacks of pricing elements that are used to calculate the final net price of a product using the Pricing Procedure Builder. Create a pricing procedure and add elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d322222e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">To run the Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322222e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

Calculate the list rate of a lending product based on the elements and data that are set up in decision tables.

- Pricing Setting element: This element maps commonly used variables in a pricing procedure to context tags.

- List Price element: This element is used to read the relevant record of the product that’s priced. The filter is the ProductId and the List Rate is the output.

- Price Adjustment Matrix: This element adjusts the list rate based on the adjustment record. This element is used one time per adjustment type.

[Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&type=5&language=en_US)
- [_Salesforce Help_: Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&type=5&language=en_US)