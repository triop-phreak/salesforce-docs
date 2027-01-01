---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3f52f291ac0f66d8b4055ba2dc2ae6aa3261c5018a6adc30415a2e5a4834e13
title: Assign Attributes to Insurance Product Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_assign_attributes_to_product_classifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_assign_attributes_to_product_classifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d63f4c85c4edd298a52c23b3d7f3d8642e5f3872f82798cef659dedb73b220
description: After you create a product classification, assign attributes to it. Attributes define the information you want to capture at runtime. For example, the Member product classification uses the Basic Information category and Contact information. Assigning attributes ensures that every product inheriting the classification automatically carries these characteristics.
products:
  - Insurance
release: "264"
---
# Assign Attributes to Insurance Product Classifications

After you create a product classification, assign attributes to it. Attributes define the information you want to capture at runtime. For example, the Member product classification uses the Basic Information category and Contact information. Assigning attributes ensures that every product inheriting the classification automatically carries these characteristics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d301496e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e72 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e72 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

Because every attribute in this model already belongs to an attribute category, assign attributes by category. This approach is faster and less error-prone than selecting attributes one by one.

1. Select the product classification you want to update. For example, Member.
2. Navigate to the Attributes tab.
3. In the Attributes section, click **Assign**.
4. Select Assign Attributes by category to assign a collection of attributes to the product classification.
5. Click **Next**.
6. For Member classification, assign these attribute categories:
    
    - Basic Information: First Name, Last Name, Age, Gender, Marital Status, Smoker Status
    - Contact Information: Email, State, City, Contact Number
7. Click **Assign**.
8. Save your changes.

The selected attributes are now associated with the product classification. Any product that inherits this classification automatically includes the attributes for configuration and rating.

Follow the same procedure to add these attributes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301496e185">Product classification</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301496e188">attibute categories</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product classification" class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e185 ">Group Summary</td>

            <td data-label="attibute categories" class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e188 ">
              <ul>
                <li>Summary Reference Record</li>

                <li>Summary Information</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product classification" class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e185 ">Coverage</td>

            <td data-label="attibute categories" class="slds-cell-wrap" style="vertical-align:top;" headers="d301496e188 ">
              <ul>
                <li>In-Network Coverage Terms</li>

                <li>Out-Network Coverage Terms</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>