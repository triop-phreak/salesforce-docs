---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3efe6a93711c3ceeccbbcd26e02e9c01a2ca96514a7bd87042a14c93939339d0
title: Set Up Products for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_set_up_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_set_up_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee990e38ff3867eafba05e0ba0d24b8822d5de79f6c67bfa6f9e7d6c4a1929db
description: Prepare your product catalog to reflect the business deposit accounts your institution offers. Create products, such as business checking and business savings accounts, and configure their attributes. These configurations ensure the intake Omniscript run correctly, validates inputs, and surfaces the right offers.
products:
  - Financial Services
release: "264"
---
# Set Up Products for Business Deposit Account Intake

Prepare your product catalog to reflect the business deposit accounts your institution offers. Create products, such as business checking and business savings accounts, and configure their attributes. These configurations ensure the intake Omniscript run correctly, validates inputs, and surfaces the right offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Lightning Experience</strong></p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- Create Catalogs for Business Deposit Account — Set up your business deposit account product catalog so the intake flow can present products to applicants and launch the correct Omniscript. Create a product category to group your business deposit account products so applicants can browse and select them from the Experience Cloud portal.
- Create Business Deposit Account Products — Create individual deposit account products under the Business Deposit Accounts category to represent the specific account types that business applicants can apply for. For example, create a Current Account product for businesses that need an account for frequent deposits, withdrawals, and payments.
- Define and Update Product Attributes — Configure product attributes to define the deposit-account-specific values that drive offer generation, funding validation, and Omniscript navigation.

- **[Product Attributes for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_product_attributes.htm&release=264.0.0&type=5)**  
    Product attributes control how the Business Deposit Account Intake Omniscript behaves for each product. They determine the available funding methods, validate initial deposit requirements, and store proposal details. Configure these attributes in the Product Catalog to ensure the Omniscript launches, validates inputs, and generates offers correctly.