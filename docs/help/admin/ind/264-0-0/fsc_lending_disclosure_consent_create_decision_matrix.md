---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fe51342c5c586b6e088ec04b261ad4236f28832a0b188e600e645c2041197b2
title: Create a Decision Matrix for Disclosure and Consent in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_disclosure_consent_create_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_create_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16fc3fa7215c3c9c2208e5d438f936fe27787bf6e06f6c9bf2da0df1922d3dd3
description: Customize the Authorization Form Text to show to clients on the Disclosure and Consent section of their loan application. A decision matrix matches input values to a table row and returns the row's output values. Create a decision matrix with the input columns for Product Id, ApplicantType, and Level, and an output column for DataUsePurpose.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for Disclosure and Consent in Digital Origination for Lending

Customize the Authorization Form Text to show to clients on the Disclosure and Consent section of their loan application. A decision matrix matches input values to a table row and returns the row's output values. Create a decision matrix with the input columns for Product Id, ApplicantType, and Level, and an output column for DataUsePurpose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d315070e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">To create deision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">
              <p style="margin-bottom:0;">Rule Engine Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">To run decision matrix rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315070e69 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note

Applicants must have Detail Authorization Form Text read access on the Authorization Form Text object to read the text on the application form.

Make sure that you [set up business rules engine](https://help.salesforce.com/s/articleView?id=ind.set_up_business_rules_engine.htm&type=5&language=en_US).

In this example, create a decision matrix that links the personal loan product and primary applicant type to a data use purpose, so that the correct disclosure and consent text appears during the loan application.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter the **Name** LendingDataUsePurposes. For Type, select **Standard**, and then click **Save**.
6. Click the **Related** tab.
7. In the Decision Matrix Versions, click **LendingDataUsePurposes V1**.
8. Click **Add Column**, add four columns with the following data, and then click **Done**.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | productId | Input | Text |
    | applicantType | Input | Text |
    | level | Input | Text |
    | dataUsePurposeId | Input | Text |
9. From the App Launcher, find and create a product. (Skip this step if you already have products.)
    1. To create a product, click **New**.
    2. Enter a product name and select **Active**.
    3. Enter a display URL.
    4. Select a **Product Family**.
    5. Select a **Product Type**, and then select **Based On** to align the product to a product classification.
    6. Enter a product code.
    7. Enter a product description and save the product.
10. From the App Launcher, find and select **Data Use Purpose**.
    1. Click **New** if you don’t have data use purpose records. Don’t set the Data Use Purpose to active.
    2. Enter a name and description.
    3. To align the data use purpose to a data use legal basis, select a legal basis.
    4. Deselect **Is Active**.
    5. Save the data use purpose.
11. From the App Launcher, find and select **Authorization Form**.
    1. Click **New** or choose an existing one.
    2. Enter a name.
    3. (Optional) Select **Is Signature Required**, and then click **Save**.
    4. Click the **Related** tab.
    5. In the Authorization Form Text section, click **New**.
    6. Enter a name.
    7. Enter your text into the Detail Authorization Form Text field.
    8. Select English **Locale**.
        
        When an applicant completes the application from an English locale, the English authorization form text displays.
    9. Select **Active**.
    10. Save your changes.
    11. Similarly, to customize the authorization form text for other locals, complete the steps.
12. Edit the Data Use Purpose record created in the previous step.
    1. From the App Launcher find and select the data use purpose that you created in the previous step.
    2. Click the **Related** tab.
    3. In the Authorization Form Data Use section, click **New**.
    4. Enter a name.
    5. Select the authorization form that you created in the previous step.
    6. Select the data use purpose you created in the previous step.
    7. Click **Save**.
    8. On the data use purpose record, click the **Details** tab, and select **Is Active**.
    9. Save your changes.
13. From the App Launcher, find and select **Business Rules Engine**.
    
    1. In the menu, select **Lookup Tables**.
    2. Select the **LendingDataUsePurposes** decision matrix.
    3. In the Decision Matrix Versions, click **LendingDataUsePurposes V1**.
    4. Click **Add Row**.
    5. Add a row with the following data, then click **Done**.
    
       
    | ProductId | ApplicantType | Level | DataUsePurpose |
    | --- | --- | --- | --- |
    | ProductId created in the previous step. | Primary Applicant | ApplicationFormProduct | DataUsePurpose ID created in the previous step. |
14. Save and activate the decision matrix.

#### See Also

- [_Salesforce Help_: Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [_Salesforce Help_: Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [_Salesforce Help_: Fields in Data Use Purpose Records](https://help.salesforce.com/s/articleView?id=platform.data_use_purpose_fields.htm&type=5&language=en_US)
- [Create a Catalog for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_create_catalog.htm&release=264.0.0&type=5 "A catalog is a collection of the products that you sell, organized into categories for easier findability. You must create a catalog before you create catalog categories and assign products to them. Use Product Catalog Management to create and manage your catalogs.")