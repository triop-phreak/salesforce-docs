---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68b7842a6918ca63fc9fe2345ef29dc7b66bf0da18acb1d31317b9acc838e6f
title: Create Insurance Products for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_model_create_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_model_create_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e6c32271615842aea3c24b7edd2085e9583da68cdb0e2d86bb0d526c2f393d
description: Create products for the Medical Platinum hierarchy. Root product is the top-level spec that defines an insurance product, such as a health, dental, or vision plan. It can include one or more group classes, members, and coverages.
products:
  - Insurance
release: "264"
---
# Create Insurance Products for Group Benefits

Create products for the Medical Platinum hierarchy. Root product is the top-level spec that defines an insurance product, such as a health, dental, or vision plan. It can include one or more group classes, members, and coverages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d347060e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347060e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d347060e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Select **Product** as the record type.
4. Click **Next**.
5. Enter these field values:
    
    - Name: Medical Platinum
    - Product Code: medPlatinum
    - Product Type: Bundle
    - Status: Active
    - Description: Medical Platinum root insurance product
6. Click **Save**.

Repeat the process to create additional products for group summary, group census member, and coverages.

     
| Product spec | record type | product name | based on | product code | bundle |
| --- | --- | --- | --- | --- | --- |
| Group Summary | Group Summary | Group Summary | GroupSummary | groupSummary | Yes |
| Group Census Member | Group Census Member | Member – Medical Platinum | Member | medPlatinumMember | Yes |
| Coverage | Coverage | Preventive Care & Wellness | Coverage | pcw | No |
| Coverage | Coverage | Out-Patient | Coverage | outPatient | No |
| Coverage | Coverage | Maternity Care | Coverage | maternityCare | No |
| Coverage | Coverage | Critical Illness & Surgery | Coverage | cis | No |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

- Product Catalog Management dynamically makes all products based on the classification available at the time of selection at run time. However, for Group Summary product classification, only one active product should inherit this classification.
- For consistency, concatenate the root product code with "Member". For example, if the root product code is medPlatinum, use medPlatinumMember for the group census member product.