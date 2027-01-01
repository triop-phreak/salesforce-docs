---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dca50f598e91c52a063b9c1d44037447dce95a81d2becce853d6b429aa4d11b9
title: Add a Practitioner, Identifier, and Healthcare Provider NPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_practitioner_identififer_healthcareprovider_npi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_practitioner_identififer_healthcareprovider_npi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f00cb1ca852ffa608a31be3471b501688737fb246ddeaa62bd13a63ee99f56
description: In the Health and Life Sciences industry, practitioners play a critical role by providing essential healthcare to patients. In a pharmacy benefits verification request, patient services representatives provide the name and an ID of the practitioner who takes care of patients. Pharmacy Benefits Verification uses a numeric ID to specify a practitioner. In the US, this ID is the National Provider Identifier (NPI), but you can substitute the ID used in your country or region.
products:
  - Life Sciences
release: "264"
---
# Add a Practitioner, Identifier, and Healthcare Provider NPI

In the Health and Life Sciences industry, practitioners play a critical role by providing essential healthcare to patients. In a pharmacy benefits verification request, patient services representatives provide the name and an ID of the practitioner who takes care of patients. Pharmacy Benefits Verification uses a numeric ID to specify a practitioner. In the US, this ID is the National Provider Identifier (NPI), but you can substitute the ID used in your country or region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176456e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">To create account records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">To create identifier records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">Manage Pharmacy Benefits Verification permission set</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">To create healthcare provider npi records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176456e54 ">
              <p style="margin-bottom:0;">Health Cloud Starter (for Life Sciences Cloud) OR Health Cloud Foundation (for Health
                Cloud) permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

Before you create a person account, make sure you add Email field on the Person Account page layout.

Create a related list of identifiers for person account records. In pharmacy benefits verification, each practitioner record requires an identifier. This identifier populates the practitioner ID field in the verification request. Create a healthcare provider NPI to represent identifiers from the National Provider Identifier that are assigned to each practitioner.

In pharmacy benefits verification, practitioners are represented as person account records.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select **Person Account** as the record type, and click **Next**.
4. Enter the first and last name.
5. Enter the birthdate, email, and phone.
6. Select the gender.
7. Save your changes.
8. In the Identifiers related list, click **New**.
9. In ID Value, enter the practitioner's national provider ID specific to your country or region.
10. Enter the source system.
    
    For example, Infinitus.
11. Save your changes.
12. Create a Healthcare Provider NPI.
    1. From the App Launcher, find and select **Healthcare Provider NPIs**.
    2. Click **New**.
    3. Enter a name.
    4. Select an NPI Type.
    5. In Account, select the person account that you created for the practitioner earlier.
    6. Save your changes.
13. [Create Records for Healthcare Practitioners](https://help.salesforce.com/s/articleView?id=ind.lsc_create_records_for_healthcare_practitioners.htm&language=en_US)

#### See Also

- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&language=en_US)