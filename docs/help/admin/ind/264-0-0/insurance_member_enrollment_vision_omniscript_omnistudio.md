---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e69202094ee5a080dfef0b8dd6e193ba8741c68a09d583281d375114646ac23
title: Member Enrollment Vision OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_member_enrollment_vision_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_vision_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68dee7d019a64922781b278d61d02fc76a1653c44a2f33ded2858055a283e6ec
description: During the enrollment process, this OmniScript Configures member enrollment for vision plans.
products:
  - Insurance
release: "264"
---
# Member Enrollment Vision OmniScript

During the enrollment process, this OmniScript Configures member enrollment for vision plans.

This OmniScript isn't meant to be used alone. It's called by the [Member Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5 "After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.") in the Group Voluntary Benefits with OmniStudio Application.

## How It Works

The Member Enrollment Vision OmniScript takes the user data (from the previous steps in the flow that uses this OmniScript) and displays the available vision plans from the contract and lets you select your plan and the members you want to add to it.

The OmniScript then uses this data to set values for the selected products and members to be enrolled and creates a policy.

## What's In It

You can find the Member Enrollment Vision OmniScript in the Vlocity OmniScript Designer as:

- Type/SubType - ins/EnrolmentVision
- OmniScript Name - MemberEnrollmentVision

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360170e84">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360170e90">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360170e96">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360170e102">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">userInputs</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Transforms user input data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">Ins_TransUserInputs_MemberEnrollmentOSVision</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">visionProduct</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Lets the user select a vision plan and the members to be enrolled in it.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">getQuoteLineItemsVision</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Retrieves the quote line items.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">Ins_GetQuoteLineItemsVision</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">SetValuesVisionPlan</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Assigns an Id to the selected vision plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">VisionSelectedProducts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Assigns the relevant Ids to the selected plan and members enrolled in the plan.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e84 ">
              <p style="margin-bottom:0;">transformForEnrollmentVision</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e90 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e96 ">
              <p style="margin-bottom:0;">Transforms the vision plan enrollment data into attribute data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d360170e102 ">
              <p style="margin-bottom:0;">Ins_TransForEnrolment_MemberEnrollmentVision</p>
            </td>

          </tr>
        </tbody>
      </table>