---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 191e786867166f2c4ed73f496e8718067300c57229f9890b1866fb85d6f82f4c
title: Member Enrollment Medical OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_member_enrollment_medical_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_medical_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859666433962ec6ce3828ae9848fea7d2ae2991499c4e7d0cae51d6eb4c74f09
description: During the enrollment process, this OmniScript Configures member enrollment for medical plans.
products:
  - Insurance
release: "264"
---
# Member Enrollment Medical OmniScript

During the enrollment process, this OmniScript Configures member enrollment for medical plans.

This OmniScript isn't meant to be used alone. It's called by the [Member Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5 "After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.") in the Group Voluntary Benefits with OmniStudio Application.

## How It Works

The Member Enrollment Medical OmniScript takes the user data (from the previous steps in the flow that uses this OmniScript) and displays the available medical plans from the contract and lets you select your plan.

The OmniScript then uses this data to set values for the selected products and members to be enrolled.

## What's In It

You can find the Member Enrollment Medical OmniScript in the Vlocity OmniScript Designer as:

- Type/SubType - ins/EnrolmentMedical
- OmniScript Name - MemberEnrollmentMedical

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133634e78">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133634e84">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133634e90">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133634e96">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">userInputsMedical</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Transforms user input data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">Ins_TransUserInputs_MemberEnrollmentOSMedical</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">medicalProduct</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Lets the user select a medical plan and the members to be enrolled in it.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">DataMapperExtractAction1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Retrieves the quote line items.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">Ins_GetQuoteLineItemsMedical</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">SetValuesMedicalPlan</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Assigns an Id to the selected medical plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">MedicalSelectedProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Assigns the relevant Ids to the selected plan and members enrolled in the plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e78 ">
              <p style="margin-bottom:0;">transformForEnrollmentMedical</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e84 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e90 ">
              <p style="margin-bottom:0;">Transforms the medical plan enrollment data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d133634e96 ">
              <p style="margin-bottom:0;">Ins_TransForEnrolment_MemberEnrollmentMedical</p>
            </td>

          </tr>
        </tbody>
      </table>