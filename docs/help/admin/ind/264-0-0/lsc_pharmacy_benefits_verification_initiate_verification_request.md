---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff95c5129f91ddd1695655ebde87df9dd978aa6a0956641dbb27296daedccf91
title: Initiate a Manual or Electronic Verification Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_initiate_verification_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_initiate_verification_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a985b31e71ebf465036cb46d81e604d7c29a332394732a6d3d1133776ccc6fb
description: Initiate a manual or electronic pharmacy benefits verification request to generate patients’ benefits packages, and furnish a concise summary of the benefits related to the medications prescribed within a care program.
products:
  - Life Sciences
release: "264"
---
# Initiate a Manual or Electronic Verification Request

Initiate a manual or electronic pharmacy benefits verification request to generate patients’ benefits packages, and furnish a concise summary of the benefits related to the medications prescribed within a care program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79516e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79516e66 ">To create a verification request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79516e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

Before you create the verification request, you must set up the data for patients, member plans, purchaser plans, practitioners, payors, drugs, and pharmacies.

A verification request consists of the data related to the patient’s prescriber, drug, and pharmacy. To speed up the request creation process, by default, prescriber, drug, and pharmacy fields are auto-populated with the values used in the last verification request.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning Depending on the number of pharmacy, practitioner, or drug records in your Salesforce org, the time to select the values associated with those records can vary.

Regardless of the type of verification request, follow the steps to launch the guided flow.

1. From the App Launcher, find and select **Care Program Enrollee**.
2. Select care program enrollee.
3. Click the **Pharmacy Benefits Verification** tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The tab name for your Salesforce org can vary based on your admin setup.
4. To launch a guided flow, click **New Manual Request** for a manual verification request, or click **New Electronic Request** for an electronic verification request.
5. Select the name of the patient's practitioner.
6. Under Prescriber Details, select the name of the patient's practitioner.
    
    The National Practitioner ID is automatically populated.
7. Click **Next**.
8. Under Drug Details, select the name of the drug prescribed to the patient's prescribed drug name.
9. Enter the supply duration in days.
10. Enter the quantity.
11. Select the unit of measure.
12. Under Pharmacy Details, select the pharmacy name.
    
    The other details of the pharmacy, such as Pharmacy ID, Phone, Type, and Address are automatically populated.
13. Click **Submit**.
    
    You see a message that confirms the submission of the benefit verification request.
14. Click **Done**.

#### See Also

- [Add a Pharmacy, and Identifier](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_setup_pharmacy_data.htm&release=264.0.0&type=5 "Pharmacies provide patient access to essential medications and healthcare products. In the pharmacy benefits verification request, agents provide the preferred pharmacy name that the pharmacy benefits must be verified for. Pharmacy Benefits Verification uses a numeric ID to specify a pharmacy.")
- [Addition of Care Program and Related Records](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_verify_care_program_data.htm&release=264.0.0&type=5 "Pharmacy Benefits Verification uses care program as the backbone of its operation. At its core, pharmacy benefits verification uses care programs, care program enrollees, and care program products.")
- [Add a Product, Code Set, and Code Set Bundle](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_product.htm&release=264.0.0&type=5 "Pharmacy Benefits Verification uses Product as a base object to represent the drug or medicine that’s prescribed to the patient. Representataives verify the pharmacy benefits for each drug prescribed to the patient.")
- [Create Records for Healthcare Practitioners](https://help.salesforce.com/s/articleView?id=ind.lsc_create_records_for_healthcare_practitioners.htm&release=264.0.0&type=5 "Create a person account record to represent a healthcare practitioner as a person and create a healthcare provider record to represent what the practitioner does.")