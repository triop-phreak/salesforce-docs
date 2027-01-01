---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 235c3b17ba5df060821c9c5b6586e6f3b8fe87047a8cc7c1c9fcfd265a69efae
title: Member Enrollment Dental OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_member_enrollment_dental_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_dental_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1aa1ef1e72a724e086ed91ca117a6e2c06a22ad8fc81d05963ac6ef13f8632a
description: During the enrollment process, this OmniScript Configures member enrollment for dental plans.
products:
  - Insurance
release: "264"
---
# Member Enrollment Dental OmniScript

During the enrollment process, this OmniScript Configures member enrollment for dental plans.

This OmniScript isn't meant to be used alone. It's called by the [Member Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5 "After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.") in the Group Voluntary Benefits with OmniStudio Application.

## How It Works

The Member Enrollment Dental OmniScript takes the user data (from the previous steps in the flow that uses this OmniScript) and displays the available dental plans from the contract and lets you select your plan.

The OmniScript then uses this data to set values for the selected products and members to be enrolled.

## What's In It

You can find the Member Enrollment Dental OmniScript in the Vlocity OmniScript Designer as:

- Type/SubType - ins/EnrolmentDental
- OmniScript Name - MemberEnrollmentDental

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298816e78">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298816e84">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298816e90">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d298816e96">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">userInputsDental</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Transforms user input data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">Ins_TransUserInputs_MemberEnrollmentDental</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">dentalProduct</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Lets the user select a dental plan and the members to be enrolled in it.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">DataMapperExtractAction1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Retrieves the quote line items.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">InsGetQuoteLineItemsDental</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">SetValuesDentalPlan</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Assigns an Id to the selected dental plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">DentalSelectedProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Assigns the relevant Ids to the selected plan and members enrolled in the plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e78 ">
              <p style="margin-bottom:0;">transformForEnrollmentDental</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e84 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e90 ">
              <p style="margin-bottom:0;">Transforms the dental plan enrollment data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d298816e96 ">
              <p style="margin-bottom:0;">Ins_TransForEnrolment_MemberEnrollmentDental</p>
            </td>

          </tr>
        </tbody>
      </table>