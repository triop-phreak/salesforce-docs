---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb4af8f6473bd477a84c7c55e72bbb27f550fed230220a5eaef81d99bf14552c
title: Assign and Edit Attributes in the Personal Loans Product Classification for Digital Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_edit_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_edit_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f18941c0cbf8add87af20cfa00ccf3d7522ddfd79ce2c9fff668029b2929a29
description: Product classifications hold a collection of attributes that describe the general properties of products. You can assign individual attributes to a product classification or a collection of attributes through attribute categories. Customize the default values to meet the needs of your company.
products:
  - Financial Services
release: "264"
---
# Assign and Edit Attributes in the Personal Loans Product Classification for Digital Lending

Product classifications hold a collection of attributes that describe the general properties of products. You can assign individual attributes to a product classification or a collection of attributes through attribute categories. Customize the default values to meet the needs of your company.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43282e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

1. Assign LoanTerm, MaxLoanAmount, MinLoanAmount, OmniScriptName, and OfferValidPeriod attributes to the Personal Loans product classification.
    1. From App Launcher, select **Product Catalog Management**, then select **Product Classifications**.
    2. On the Product Classifications list view page, click the product classification that you created in Create Personal Loans Product Classification for Digital Lending, for example, Personal Loans.
    3. Click the **Attributes** tab.
    4. In the Attributes section, click **Assign**.
    5. Select **Assign Attributes by Category** and click **Next**.
    6. Select **LoanTerm**, **MaxLoanAmount**, **MinLoanAmount**, OmniScriptName, and OfferValidPeriod and click **Assign**.
2. Edit the default value for MinLoanAmount, MaxLoanAmount, OmniScriptName, and OfferValidPeriod.
    
    1. From App Launcher, select **Product Catalog Management**, then select **Product Classifications**.
    2. On the Product Classifications list view page, click the product classification that you created in Create Personal Loans Product Classification for Digital Lending, for example, Personal Loans.
    3. Click the **Attributes** tab.
    4. Click the action icon associated with the MinLoanAmount attribute, and click **Edit**.
    5. Enter 1 in the Default Value field and save your changes.
    6. Click the action icon associated with the MaxLoanAmount attribute, and click **Edit**.
    7. Enter 100000 in the Default Value field and save your changes.
    8. Click the action icon associated with the OmniScriptName attribute, and click **Edit**
    9. Enter ApplicantIntake in the Default Value field and save your changes.
    10. Click the action icon associated with the OfferValidPeriod attribute, and click **Edit**
    11. Enter 30 in the Default Value field and save your changes.
    
    If you’re configuring a secure loan product, such as an auto loan, enter ApplicantIntakeSecured as the default value for OmniScriptName.

#### See Also

- [_Salesforce Help_: Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&type=5&language=en_US)
- [_Salesforce Help_: Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&language=en_US)