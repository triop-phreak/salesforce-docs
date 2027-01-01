---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 690906084cf201cf0f50393f099eeff10757d94818b9f73dfdc0ae39522532c9
title: Add a Product, Code Set, and Code Set Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d055e2c68408078eab80e25266586acc95f0e0b35e89419f4daec42ec5e5ef
description: Pharmacy Benefits Verification uses Product as a base object to represent the drug or medicine that’s prescribed to the patient. Representataives verify the pharmacy benefits for each drug prescribed to the patient.
products:
  - Life Sciences
release: "264"
---
# Add a Product, Code Set, and Code Set Bundle

Pharmacy Benefits Verification uses Product as a base object to represent the drug or medicine that’s prescribed to the patient. Representataives verify the pharmacy benefits for each drug prescribed to the patient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234955e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234955e66 ">To create product records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234955e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234955e66 ">To create code set and code set bundle records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234955e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a Product.
    1. From the App Launcher, find and select **Products**.
    2. Click **New**.
    3. Enter the product name, product code, and a description.
    4. Select **Active**.
    5. Save your changes.
2. Create a Code Set.
    1. From the App Launcher, find and select **Code Sets**.
    2. Click **New**.
    3. Enter the name, source system.
    4. In the code, enter the product code that you created.
    5. Select **Active**.
    6. Save your changes.
3. Create a Code Set Bundle.
    1. From the App Launcher, find and select **Code Set Bundles**.
    2. Click **New**.
    3. Enter the name, source system, and a code.
    4. In code set 1, enter the code set that you created for the product in context.
    5. Save your changes.

#### See Also

- [Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.lsc_code_sets_and_code_set_bundles.htm&language=en_US)