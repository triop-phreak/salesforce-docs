---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 259470951390a4d20b0e970fcd93c13bb4a26b5adb63ffa8ea7e469f06fccb34
title: Member Enrollment Additional OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_member_enrollment_additional_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_additional_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d3c8b4f31bcd8a184d0867110a2fbc067e76539039add6baa4240e8cd831a4c
description: During the enrollment process, this OmniScript configures member enrollment for additional plans.
products:
  - Insurance
release: "264"
---
# Member Enrollment Additional OmniScript

During the enrollment process, this OmniScript configures member enrollment for additional plans.

This OmniScript isn't meant to be used alone. It's called by the [Member Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5 "After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.") in the Group Voluntary Benefits with OmniStudio Application.

## How It Works

The Member Enrollment Additional OmniScript takes the user data (from the previous steps in the flow that uses this OmniScript) and displays the available additional plans from the contract and lets you select your plan.

The OmniScript then uses this data to set values for the selected products and members to be enrolled.

## What's In It

You can find the Member Enrollment Additional OmniScript in the Vlocity OmniScript Designer as:

- Type/SubType - ins/EnrolmentAdditional
- OmniScript Name - MemberEnrollmentAdditional

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91115e84">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91115e90">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91115e96">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91115e102">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e84 ">
              <p style="margin-bottom:0;">getAdditionalPlansQlClId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e90 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e96 ">
              <p style="margin-bottom:0;">Retrieves the plan ID, product name, and quote line item ID for the additional product.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e102 ">
              <p style="margin-bottom:0;">ins_readAdditionaPlanQlIdClId_OS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e84 ">
              <p style="margin-bottom:0;">userInputsAdditional</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e90 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e96 ">
              <p style="margin-bottom:0;">Transforms the user information to attribute values for the additional product.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e102 ">
              <p style="margin-bottom:0;">Ins_TransUserInputs_MemberEnrollmentAdditional_OS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e84 ">
              <p style="margin-bottom:0;">AdditionalProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e90 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e96 ">
              <p style="margin-bottom:0;">Displays the additional products to the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e102 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e84 ">
              <p style="margin-bottom:0;">AdditionalSelectedProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e90 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e96 ">
              <p style="margin-bottom:0;">Assigns the selected product IDs to the AdditionalPlanEnrollment element.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e102 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e84 ">
              <p style="margin-bottom:0;">transformForEnrollmentAdditional</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e90 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e96 ">
              <p style="margin-bottom:0;">Transforms the additional plan enrollment data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d91115e102 ">
              <p style="margin-bottom:0;">Ins_TransForEnrolment_MemberEnrollmentAdditional</p>
            </td>

          </tr>
        </tbody>
      </table>