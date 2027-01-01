---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c3b1aa8d360d1b5259cf1e1086e6ae5084e6808f0339ca34baa0122f46ae42
title: Organize Products into Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_organize_products_into_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_organize_products_into_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcb80c53d719dd5938f28d58085a70833f90b524a7a14871c437085681a9c924
description: Add categories to group similar products within the catalog. For example, you can add Dental, Medical, Vision categories to the Group Insurance catalog.
products:
  - Insurance
release: "264"
---
# Organize Products into Categories

Add categories to group similar products within the catalog. For example, you can add Dental, Medical, Vision categories to the Group Insurance catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70292e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70292e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70292e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. Open the catalog you created, for example, Group Insurance.
2. Click **Categories**.
3. Click **Create Category**.
4. In the New Category window, enter these details:
    
    - Name: Medical
    - Description: Medical insurance products such as Medical Platinum, Medical Gold, Medical Silver.
    - Parent Category: leave blank (subcategories aren’t supported in group insurance).
    - Sort Order: 1 (controls the order in which categories appear during plan selection).
    - Category Code: medical
5. Save your changes.

Repeat the process to create categories such as Dental and Vision.