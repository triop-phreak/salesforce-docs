---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dff8898ba487e2b5d7296e40a5c67912cd81a435d5fec40cc3a014e787d9d2c
title: Add Products for Student Financials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_products_for_student_financials.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_products_for_student_financials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36ea06d5be335b58c8a724d7437481ce66fbf4f34d63b815db2f3b21767cf75
description: Use products to model student fees such as in-state tuition, international student tuition, lab fees, and meal plans. After you create products, you link them together in price books that you associate with academic intervals such as the current fall term. You can create multiple price books for fees that change yearly or vary based on learner attributes.
products:
  - Education
release: "264"
---
# Add Products for Student Financials

Use products to model student fees such as in-state tuition, international student tuition, lab fees, and meal plans. After you create products, you link them together in price books that you associate with academic intervals such as the current fall term. You can create multiple price books for fees that change yearly or vary based on learner attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d44915e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44915e76 ">To create a product for student financial account management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44915e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that:

- Set Up Student Financial Account Management is enabled.
- The student financial account management objects are set up in your org.

1. From the app launcher, find and select **Student Financials**.
2. On the Home page, click **Price Books**.
3. Click **New**.
4. Fill in the fields.
    
    For more information, see [Create Custom Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_create.htm&type=5&language=en_US).
5. In the Price Books list view, click the newly created price book.
6. In the Related tab, click **Add Products**.
7. Add products to represent student fees.
    
    For more information, see [Product, Price Book, Price Book Entry, and Product Schedule Fields](https://help.salesforce.com/s/articleView?id=sales.products_fields.htm&type=5&language=en_US).