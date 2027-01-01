---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36906f2b8abb1f6c66c22c4562d5b5a9c9c7db141cde7a7748a59a8422f8c99d
title: Add a Pharmacy, and Identifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_setup_pharmacy_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_setup_pharmacy_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13ec5be68ea29e5b7556217186092c970130d6b09472b979500c913a0321521a
description: Pharmacies provide patient access to essential medications and healthcare products. In the pharmacy benefits verification request, agents provide the preferred pharmacy name that the pharmacy benefits must be verified for. Pharmacy Benefits Verification uses a numeric ID to specify a pharmacy.
products:
  - Life Sciences
release: "264"
---
# Add a Pharmacy, and Identifier

Pharmacies provide patient access to essential medications and healthcare products. In the pharmacy benefits verification request, agents provide the preferred pharmacy name that the pharmacy benefits must be verified for. Pharmacy Benefits Verification uses a numeric ID to specify a pharmacy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261297e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261297e66 ">To create account records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261297e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261297e66 ">To create identifier records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261297e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

Create a related list of identifiers for business account records. In pharmacy benefits verification, identifiers are required for each pharmacy record to populate the pharmacy ID in the verification request.

In pharmacy benefits verification, pharmacies are represented as business account records.

1. Create a pharmacy.
    1. From the App Launcher, find and select **Accounts**.
    2. Click **New**.
    3. Select **Business Account** as the record type, and click **Next**.
    4. Enter the pharmacy name.
    5. Select the type for the pharmacy.
    6. Select **Active**.
    7. Enter the phone.
    8. Save your changes.
2. Create an identifier.
    1. From the App Launcher, find and select **Identifiers**.
    2. Click **New**.
    3. In parent record, select **Account**, and enter the account that you created for the pharmacy.
    4. In ID Value, enter the value specific to your country or region.
    5. Enter the source system.
    6. Save your changes.

#### See Also

- [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&type=5&language=en_US)