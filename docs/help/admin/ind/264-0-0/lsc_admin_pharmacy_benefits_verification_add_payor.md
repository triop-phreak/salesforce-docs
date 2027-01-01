---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af088663432adfdc7a845a20377065a734334fd1b4b745862b7b2fa355ecc83
title: Add a Payor, Identifier, Contact Point Phone, Contact Point Email and Contact Point Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_payor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_payor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28955acec01224c0434bf9d9e446b100c6e80ae13fc0bb3449498c4540cba797
description: In pharmacy benefits verification, payors are represented as a business account. Create a business account to represent the payor, its identifier, contact point phone, contact point email, and contact point address. Identifiers are required for each payor to get their payor ID.
products:
  - Life Sciences
release: "264"
---
# Add a Payor, Identifier, Contact Point Phone, Contact Point Email and Contact Point Address

In pharmacy benefits verification, payors are represented as a business account. Create a business account to represent the payor, its identifier, contact point phone, contact point email, and contact point address. Identifiers are required for each payor to get their payor ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64900e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">To create account records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">To create identifier records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">To create contact point address, contact point email, and contact point phone
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64900e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

Before you create contact point phone, contact point email, and contact point address, make sure you add them to the related list of Account page layout.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select **Business Account** as the record type, and click **Next**.
4. Enter the payor name.
5. Select the type for the payor.
6. Select **Active**.
7. Enter the phone.
8. Save your changes.
9. Create an Identifier.
    1. In the Identifiers related list, click **New**.
    2. In ID Value, enter the value specific to your country or region.
    3. Enter the source system.
    4. Save your changes.
10. Create a Contact Point Address.
    1. In the Contact Point Addresses related list, click **New**.
    2. Enter the name.
    3. Enter the city.
    4. Enter the state.
    5. Enter the country.
    6. Enter the postal code.
    7. Save your changes.
11. Create a Contact Point Phone.
    1. In the Contact Point Phone related list, click **New**.
    2. Enter the phone type.
    3. Enter the telephone number.
    4. Save your changes.
12. Create a Contact Point Email.
    1. In the Contact Point Email related list, click **New**.
    2. Enter the email address.
    3. Select Is Primary if this is a primary contact point email.
    4. Save your changes.

#### See Also

- [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&language=en_US)