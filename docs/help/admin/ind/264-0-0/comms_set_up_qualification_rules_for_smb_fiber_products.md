---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0246ab92e58c0e985be11d3ecf16241de7e7a79c026c54e4e692b33eb10366
title: Set Up Qualification Rules for SMB Fiber Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_qualification_rules_for_smb_fiber_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_qualification_rules_for_smb_fiber_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc36b756e053be1a1dacc3d648364b631ae7a4949fec72f3e468e9c2d8932053
description: Configure multirecipient qualification rules to define the availability of fiber products for customers based on the serviceability results for their locations. You can select any field from Quote Line Item Recipient or Order Product Recipient for the qualification criteria.
products:
  - Communications
release: "264"
---
# Set Up Qualification Rules for SMB Fiber Products

Configure multirecipient qualification rules to define the availability of fiber products for customers based on the serviceability results for their locations. You can select any field from Quote Line Item Recipient or Order Product Recipient for the qualification criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80294e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">To create a qualification rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">Manage Product Catalog</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">
              <p>Manage Product Catalog</p>
              <p>AND</p>
              <p>Rule Engine
                Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Runtime</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">To use a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">Rules Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">To update context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80294e46 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

In this example, the qualification criteria is based on the broadband connection type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)

Important If you've implemented the qualification rules configuration before Spring \`26, we recommend to use the new **MultiRecipientProductDiscovery** context definitions. The **CommsProductDiscoveryContext** are scheduled for depreciation in Spring \`27.

1. Define qualification criteria:
    1. From Setup, in the Quick Find box, enter Object Manager and select it.
    2. Click **Product Qualification**.
    3. Click **Fields & Relationships**, and add BroadbandConnectionType field with Text data type.
2. Define qualification rule decision table:
    1. From the App Launcher, find and select **Product Catalog Management**.
    2. On the Home tab, click **Qualification Rules**.
    3. To create a qualification decision table, click **New**.
    4. Enter a decision table name and API name.
    5. Select **Product Qualification** for application usage.
    6. Select **Standard Decision Tables** for decision table type.
    7. Select **Create a Decision Table**.
    8. Save your changes.
3. Define conditions and results:
    1. Select **Salesforce Object** as the source to create the decision table.
    2. Select **Product Qualification** for source object.
    3. Under Conditions, select **BroadbandConnectionType\_\_c** for the source object field, and **Equals** for operator.
    4. Click **Add Condition**.
    5. Select **ProductId** for the source object field, and **Equals** for operator.
    6. Select **All Conditions are met (AND)** for condition type.
    7. Under Results, select **IsQualified** for the source object field.
    8. Save your changes.
    9. On the Behaviours page, click **Save & Next**.
    10. On the Preview & Save page, click **Finish**.
    11. Activate the decision table.
4. Define rules:
    1. Click **View Object Record Page**, and select the product for which you want to define rules.
    2. For the product you want to define the rule, select **Edit** from the dropdown.
    3. Enter the broadband connection type.
    4. Save your changes.
5. Verify MultiRecipientProductDiscovery is shipped by default:
    1. From Setup, in the Quick Find box, enter Context Definitions and select it.
    2. Click **MultiRecipientProductDiscovery** from the list.
    3. On the Map Data tab, select product discovery mapping as **View SObject Mapping** .
6. Define qualification rule procedures:
    1. From the App Launcher, find and select **Product Catalog Management**.
    2. On the Home tab, click **Qualification Rules Procedures**.
    3. To create a qualification procedure, click **New**.
    4. Enter a qualification procedure name and API name.
    5. Select Product Qualification for usage type.
    6. Select **MultiRecipientProductDiscovery** for context definition.
    7. Save your changes.
    8. Select the qualification procedure that you’ve created.
    9. Click Add component icon![The Add Component icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/add_qualification_rules_plus_icon.jpg), and select **Multi Recipient Product Qualification** element.
    10. In the lookup table details, select **CommsProductQualificationDT**.
    11. Enter input and output parameters as per the defined conditions and results.
    12. In Settings, enter 1 for rank.
    13. In element details, select **Include in Output**.
    14. Save your changes.
    15. To simulate the qualification procedure, click **Simulate**.
    16. If needed, for multirecipient, select **Advanced** in input mode, and enter this JSON code.
        
        ```json
        {
        "Catalog": [
        {
        "Category": [
        {
        "CategoryProduct": [
        {
        "ProductId": "<Product Id1>"
        },
        {
        "ProductId": "<Product Id2>"
        }
        ]
        }
        ]
        }
        ],
        "SalesTransaction": [
        {
        "Recipient": [
        {
        "RecipientBroadbandConnectionType": "Fiber"
        },
        {
        "RecipientBroadbandConnectionType": "Copper"
        }
        ]
        }
        ]
        }
        ```
    17. Save your changes, and then activate.
7. Verify product discovery settings.
    1. From Setup, in the Quick Find box, enter Product Discovery Settings and select it.
    2. The context definition should be MultiRecipientProductDiscovery and the qualification rule procedure as CommsProductQualification.
8. Set the context definitions in pricing procedure:
    1. From the App Launcher, find and select **Price Management**.
    2. From the Expression Set Template, open **Product Discovery Pricing Procedure**.
    3. Save the pricing procedure.
    4. Go to the Pricing Procedures, and open the pricing procedure that you saved.
    5. Click **Edit**.
    6. In the context details, select **MultiRecipientProductDiscovery**, and save your changes.
    7. Click the pricing procedure version, and set the start date time to the current date time.
    8. Activate the pricing procedure.

The product list page shows the qualified products during the onboarding or purchase journey through the quote page.