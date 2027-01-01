---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cb784d8c07a68cda34b6e26c677672f8d4e4766c1148df2b6f9c04ff7af746
title: Set Up Products for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_set_up_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_set_up_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78b22f52306e698ffd1864a23cf23428156aa90d72384ece7570494320fafcde
description: Prepare your product catalog to reflect the deposit accounts your institution offers. Create products, such as savings and checking accounts, and configure their attributes. These configurations ensure the intake Omniscript launches correctly, validates inputs, and surfaces the right offers.
products:
  - Financial Services
release: "264"
---
# Set Up Products for Retail Deposit Account Origination

Prepare your product catalog to reflect the deposit accounts your institution offers. Create products, such as savings and checking accounts, and configure their attributes. These configurations ensure the intake Omniscript launches correctly, validates inputs, and surfaces the right offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- [Create Catalogs for Deposit Account](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_create_catalog.htm&type=5&language=en_US)
    
    Set up your deposit account product catalog so the intake flow can present products to applicants and launch the correct Omniscript. Create a product category to group your deposit account products so applicants can browse and select them from the Experience Cloud portal.
- [Create Deposit Account Products](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_product.htm&type=5&language=en_US)
    
    Create individual deposit account products under the Deposit Accounts category to represent the specific account types that applicants can apply for.
- [Define and Update Product Attributes for Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_define_attributes.htm&type=5&language=en_US)
    
    Configure product attributes to define the deposit-account-specific values that drive offer generation, funding validation, and Omniscript navigation. Setting up these attributes makes sure that the intake Omniscript correctly validates applicant inputs, surfaces the right offer, and stores proposal details. See [Product Attributes for Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_product_attributes.htm&release=264.0.0&type=5 "Product attributes control how the Deposit Account Origination intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.").

- **[Product Attributes for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_product_attributes.htm&release=264.0.0&type=5)**  
    Product attributes control how the Deposit Account Origination intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.