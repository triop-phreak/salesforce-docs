---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ab5aa0fecf6c26ed9482cc453c5c2666876cfa4727bdfe77141a996879f81db
title: Create Pricing Procedure for Product Configurator for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_pricing_procedure_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_pricing_procedure_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8e31e6ad6579c7902d7d741bdc892b14ca780f31b7fcec199954c58543a0c0
description: Pricing procedures are customizable stacks of pricing elements that are arranged in specific sequence and are used to calculate the final net price of a product. With Pricing Procedure Builder, create a pricing procedure and add elements.
products:
  - Financial Services
release: "264"
---
# Create Pricing Procedure for Product Configurator for Digital Origination for Lending

Pricing procedures are customizable stacks of pricing elements that are arranged in specific sequence and are used to calculate the final net price of a product. With Pricing Procedure Builder, create a pricing procedure and add elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d363503e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">To configure Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Product Catalog Management
                Designer</p>
              <p>AND</p>
              <p>Rule Engine Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce
                Pricing Design Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">To use Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363503e69 ">
              <p>Omnistudio User</p>
              <p>AND</p>
              <p>Product Catalog Management
                Viewer</p>
              <p>AND</p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Run Time</p>
            </td>

          </tr>
        </tbody>
      </table>

Calculate the list rate of a lending product based on the elements and data that are set up in decision tables.

- Attribute-Based Price element: This element calculates the price of a product based on the discounts configured for selected price impacting attributes.

- Formula-Based Pricing element: This element performs functions and mathematical calculations to generate the price of a product.

- List Group and List Operation element: A list group element filters items in a list based on the filter conditions and then performs further operations on the filtered lists. A list operation is always the first step in the list group and defines how items in the list are filtered.

- List Price element: This element is used to read the relevant record of the product that’s priced. The filter is the ProductId and the List Rate is the output.

- Price Adjustment Matrix: This element adjusts the list rate based on the adjustment record. This element is used one time per adjustment type.

- Pricing Setting element: This element maps commonly used variables in a pricing procedure to context tags.

Complete the steps to [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US) using the details.

1. Enter the name as digital\_lending\_AppFormProductProposalConfigProc.
2. Enter the API name as digital\_lending\_AppFormProductProposalConfigProc.
3. Select **Pricing** Usage Type.
4. Select **LendingProductConfigContext** Context Definition.