---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70bf612bcaf5845f73a1c6b3bf0b6101dcea286ca5464e66bfa8db7b5c60b416
title: Member Enrollment Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_member_enrollment_business_process_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0372f359d2e375ae876246ecb60aec25106d59706b474fa52a08a21a6da5badd
description: After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.
products:
  - Insurance
release: "264"
---
# Member Enrollment Business Process

After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.

## Member Enrollment OmniScript Flow

You can find the member enrollment OmniScript in the Vlocity OmniScript Designer mode under:

- Type - InsMember/enrollment
- OmniScript name - Member Enrollment

The OmniScript uses Data Mappers to get account and member details. It then uses an Integration procedure to get the product information from the contract.

Next, the OmniScript displays member and dependent information for review. Additional dependents can be added at this stage.

The OmniScript uses a series of Data Mappers to extract the verified member information and then transform the data for medical, dental, and vision plans.

Next, the OmniScript gathers information about members to be included in medical plans.

Next, an Integration Procedure merges the list for selected members for medical plans. Now the MemberEnrollmentMedical1 OmniScript is called to enroll members into medical plans.

Now the OmniScript gathers information about members to be included in dental plans.

Next, an Integration Procedure merges the list for selected members for dental plans. Now the MemberEnrollmentDental1 OmniScript is called to enroll members into dental plans.

Now the OmniScript gathers information about members to be included in vision plans.

Next, an Integration Procedure merges the list for selected members for vision plans. Now the MemberEnrollmentVision1 OmniScript is called to enroll members into vision plans.

Now the MemberEnrollmentAdditional1 OmniScript is called to enroll the primary member in additional plans.

Now an Integration Procedure calls the InsEnrollmentService:enrollPlans service to enroll the user into the selected medical, dental, vision, and additional plans. Lastly, the OmniScript displays a confirmation of the selected plans and their details.

## What's In the Member Enrollment OmniScript?

The member enrollment OmniScript calls other OmniScripts:

- [MemberEnrollmentMedical](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_medical_omniscript_omnistudio.htm&release=264.0.0&type=5 "During the enrollment process, this OmniScript Configures member enrollment for medical plans.")
- [MemberEnrollmentDental](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_dental_omniscript_omnistudio.htm&release=264.0.0&type=5 "During the enrollment process, this OmniScript Configures member enrollment for dental plans.")
- [MemberEnrollmentVision](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_vision_omniscript_omnistudio.htm&release=264.0.0&type=5 "During the enrollment process, this OmniScript Configures member enrollment for vision plans.")
- [MemberEnrollmentAdditional](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_additional_omniscript_omnistudio.htm&release=264.0.0&type=5 "During the enrollment process, this OmniScript configures member enrollment for additional plans.")

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379773e152">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379773e158">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379773e164">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379773e170">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">FetchAccountDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Retrieves the account details and insured party specifications.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">Ins_readAccountDetails_MemberEnrollmentOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">getCensusMembers</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Retrieves census member information, contract ID, and producer details.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">Ins_getCensusMemberDetails</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">getProductIdForConditionalView</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Retrieves the product ID from the contract record.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">Ins_ReadProductIdForConditionCheck_OS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">memberDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the member's details as noted in the company's records.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">SetErrors1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Errors</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays an error if the user has not agreed to terms and conditions.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">createContactsForMembers</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Creates a contact record for the member and links the contact record to the census record.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">ins_EnrollmentMemberCreateContact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setType</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets values of Medical, Dental, Vision, Term, and Additional to the insurance type.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setPrimaryMemberValuesforProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Assigns the value of the primary member to the products.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">medical</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the form to select members to be enrolled for medical plans.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCountM</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets the count for the medical plans depending on the user's choice.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">SetMedical</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart value for the medical plan selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">dental</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the form to select members to be enrolled for dental plans.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCountD</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets the count for the dental plans depending on the user's choice.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">SetMedcalDental</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart values for the medical and dental plans selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">vision</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the form to select members to be enrolled for vision plans.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCountV</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets the count for the vision plans depending on the user's choice.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCartMedicalDentalVision</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart values for the medical, dental , and vision plans selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">term</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the form to select term plans.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCountT</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets the count for the term plans depending on the user's choice.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">etCartMedicalDentalVisionTerm</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart values for the medical, dental , vision, and term plans selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">additional</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the form to select additional plans.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCountA</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets the count for the additional plans depending on the user's choice.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCHAdditionalPlanDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart value for the Critical Illness plan selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setSIAdditionalPlanDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart value for the Supplemental Health plan selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setAdditionalPremiums</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Assigns values to additional premiums, if any.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">setCartMedicalDentalVisionAdditional</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Sets cart values for the medical, dental , vision, term, and additional plans selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">ReviewDetailsCard</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays all the different plans selected by the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">ReviewScreenSetError</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Set Errors</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays an error if the user does not accept terms and conditions.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">enrollPlansForMedical</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Uses the InsEnrollmentService service to enroll the member and any dependents in medical plans. It also generates a policy number.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">EnrollPlanMedical</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">enrollPlansForDental</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Uses the InsEnrollmentService service to enroll the member and any dependents in dental plans. It also generates a policy number.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">EnrollPlanDental</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">enrollPlansForVision</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Uses the InsEnrollmentService service to enroll the member and any dependents in vision plans. It also generates a policy number.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">EnrollPlanVision</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">enrollPlansForTerm</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Uses the InsEnrollmentService service to enroll the member and any dependents in term plans. It also generates a policy number.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">InsEnrollmentTerm_EnrollPlan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">enrollPlansForAdditional</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Uses the InsEnrollmentService service to enroll the member and any dependents in additional plans. It also generates a policy number.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">EnrollPlanAdditional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">ConfirmationStep</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Displays the enrollment statement with details of all the plans the member has enrolled in.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e152 ">
              <p style="margin-bottom:0;">NavigateAction1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e158 ">
              <p style="margin-bottom:0;">Navigate Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e164 ">
              <p style="margin-bottom:0;">Navigates the user back to the policyholder Home page.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d379773e170 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

## What's Next

Want to see the OmniScript in action? Read [Member Enrollment Through the Policyholder Site](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_through_the_policyholder_site_omnistudio.htm&release=264.0.0&type=5 "If you are an employee of a group associated with a Census in an Active Contract that has the User Community Activated, you have access to a nifty policyholder digital Experience Site. You can log into the site and perform multiple tasks, including enrolling yourself into a policy of your choice.").

- **[Member Enrollment Through the Policyholder Site](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_through_the_policyholder_site_omnistudio.htm&release=264.0.0&type=5)**  
    If you are an employee of a group associated with a Census in an Active Contract that has the User Community Activated, you have access to a nifty policyholder digital Experience Site. You can log into the site and perform multiple tasks, including enrolling yourself into a policy of your choice.
- **[Member Enrollment Medical OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_medical_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    During the enrollment process, this OmniScript Configures member enrollment for medical plans.
- **[Member Enrollment Dental OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_dental_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    During the enrollment process, this OmniScript Configures member enrollment for dental plans.
- **[Member Enrollment Vision OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_vision_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    During the enrollment process, this OmniScript Configures member enrollment for vision plans.
- **[Member Enrollment Additional OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_additional_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    During the enrollment process, this OmniScript configures member enrollment for additional plans.