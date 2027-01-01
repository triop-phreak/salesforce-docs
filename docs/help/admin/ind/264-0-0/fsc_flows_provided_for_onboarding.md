---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f737b8f59c802892b0c5041373c602e531418644c984b07ad58615c77cdcb137
title: Flows Provided to Onboard Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_provided_for_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_provided_for_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac015a66dcab14115efdc05a0e0f424ae063f3c461a39f89fb0eddd8fd64fc65
description: The flows provided to onboard applicants are in the fsc_onboarding namespace. When you turn on the Sample Onboarding Application Template setting in your Salesforce org, the record-triggered flows aren’t in the active state. To initiate the onboarding process, you must activate the flows.
products:
  - Financial Services
release: "264"
---
# Flows Provided to Onboard Applicants

The flows provided to onboard applicants are in the fsc\_onboarding namespace. When you turn on the Sample Onboarding Application Template setting in your Salesforce org, the record-triggered flows aren’t in the active state. To initiate the onboarding process, you must activate the flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

This table lists the flows provided to onboard applicants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69476e71">Flow Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69476e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69476e77">Default Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Process an Application Form to Onboard a New Applicant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">
              <p>When the Flow Orchestration Instance Related Object record is created with Application Form as
                the reference object, this flow orchestration creates an Applicant record, a Party Profile
                record, and an Assessment record. The flow orchestration then processes the Application
                Form to onboard a new applicant.</p>
              <p style="margin-bottom:0;">The Flow Orchestration Instance Related object represents a junction between a flow orchestration
                instance and a related object for which the flow orchestration instance run was
                initiated.</p>
            </td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Process a Party Profile to Onboard a New Applicant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">When the Flow Orchestration Instance Related Object record is created with the
              Reference Object as Party Profile, this flow orchestration processes the Party Profile
              record for identity verification, risk assessment, and screening checks.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Resume Application</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Resumes a paused onboarding application by updating the Flow Orchestration Instance ID
              in the Flow Orchestration Instance Related
              Obj.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Initiate Application Form Onboarding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Allows the user to provide product information and specify whether additional
              applicants are needed for the application form. The flow then creates Party Profile,
              Application Form Product, and Assessment records to initiate the onboarding process.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Create Assessments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Creates Assessment records for applicants whose Applicant stage isn’t set to
              Approved.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Condition to Update Account and Opportunity
              Records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks if the stage of the Application Form record is either Approved or Rejected. If
              the stage is Approved or Rejected, the flow sets the orchestration condition to met.
              Otherwise, the flow sets the orchestration condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Check Application Form Stage and Update Account and Opportunity
              Records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks if the stage of the Application Form record is Completed. If it’s Completed,
              the flow updates the Account record with the applicant's details and changes the stage of
              the Opportunity record to Closed Won.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Resume Party Profile Onboarding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Resumes the paused party profile onboarding by updating the Flow Orchestration
              Instance ID in the Flow Orchestration
              Inst
              Related Object.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Invoke the Industries Send External Async Request Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Makes an asynchronous callout to an external endpoint to execute the callout
              request.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Conditions to Initiate Risk Assessment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks if the stage of the Party Profile record is Risk Screening and the stage of the
              Party Screening Summary record associated with the Party Profile record is Completed. If
              both conditions are met, the flow sets the orchestration condition to
              met.
              Otherwise, the flow sets the orchestration condition to not met.&nbsp;</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Assess the Risk Category for the Party Profile and Update the Party
              Profile Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">
              <p>Calls a Business Rules Engine action to assess the risk category of the Party Profile
                record that triggered the flow. The flow then creates a Party Profile Risk record and stores
                the risk category. Then the flow updates the stage of the Party Profile record to
                Approval.</p>
              <p style="margin-bottom:0;">For
                more information on how to set up an expression set to determine the risk category, see
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_determine_the_risk_category_for_a_party_profile.htm&amp;release=264.0.0&amp;type=5" title="Set up a Decision Matrix and then build an expression set to automate the calculation of a risk category for a Party Profile record.">Set Up Decision Matrices to Determine the Risk Category for a Party
                  Profile</a>.
              </p>
            </td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Request Party Profile Approval</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">
              <p>Calls an action to submit the Party Profile record to the approval process that you’ve
                set up.&nbsp;</p>
              <p style="margin-bottom:0;">For more information on how to set up the approval process for onboarding, see
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_an_approval_process_to_approve_party_profile_records.htm&amp;release=264.0.0&amp;type=5" title="To automate the review of Party Profile records that were created for onboarding applicants, create an approval process. Use approval processes to specify the sequence of steps that are necessary to approve a record.">Set Up an
                  Approval Process to Approve Party Profile Records</a>.
              </p>
            </td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Condition to Initiate Party Profile Approval</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks if the Stage of the Party Profile record is Approved. If the stage is Approved,
              the flow sets the orchestration condition to
              met.
              Otherwise, the flow sets the orchestration condition to not met.&nbsp;</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Check Party Profile Status and Update Applicant Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks if the status of the party profile is Completed. If the status is Completed,
              the flow updates the stage of the associated Applicant record to Approved. Otherwise, the
              flow updates the stage of the Applicant record to Rejected.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Resume Paused Application Form</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Resumes the onboarding of an application form by creating a flow orchestration event
              based on the record ID of the application form.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding:
              Wake
              Up the Paused Flow Orchestration to Onboard a Party Profile</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Creates a Flow Orchestration Event based on the Party Profile record ID to resume the
              onboarding process if it’s paused.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Process Flow Execution Errors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Creates a Process Exception record to process the flow execution errors and updates
              the status of the Flow Orchestration Instance Related Obj record to Fix Exceptions.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Check the Document Checklist Item Status and Update Party Profile
              Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the status of the Document Checklist Item for the Party Profile record
              is Accepted or not and updates the stage of the Party Profile record accordingly.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Check Applicant Stage and Update Application Form Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether all the Applicant records for an application form are Approved or
              Rejected. If the Applicant records are approved, the flow updates the stage of the
              associated Application Form record to Approved. Otherwise, the flow updates the stage of the
              Application Form record to Rejected.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Condition to Initiate Identity Verification&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the stage of the Party Profile record is Risk Screening and the stage
              of the Party Identity Verification record associated with the Party Profile record is
              Completed. If both conditions are met, the flow sets the orchestration condition to met.
              Otherwise, the flow sets the orchestration condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Retry Party Profile Identity Verification and Screening Checks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks the status of the identity verification and screening checks for the Party
              Profile record. If they aren’t complete, the flow allows the user to retry the identity
              verification and screening checks.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Create Application Form from Lead</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Creates an Application Form record from the Lead record and a Flow Orchestration
              Instance Related Object record to initiate the onboarding flow orchestration.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Condition to Initiate Screening Checks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the stage of the Party Profile record is Risk Screening and the stage
              of the Party Screening Summary record associated with the Party Profile record is Completed.
              If both conditions are met, the flow sets the orchestration condition to met. Otherwise, the
              flow sets the orchestration condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Conditions to Determine if the Perform Party Profile Identity
              Verification Stage is Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the stage of the Party Profile record is Risk Screening and the stage
              of the Party Identity Verification record associated with the Party Profile record isn't
              Initiated. If both conditions are met, the flow sets the orchestration condition to met.
              Otherwise, the flow sets the orchestration condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Conditions to Determine if the Perform Party Profile Screening Checks
              Stage is Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the stage of the Party Profile record is Risk Screening and the stage
              of the Party Screening Summary record associated with the Party Profile record is Completed.
              If both conditions are met, the flow sets the orchestration condition to met. Otherwise, the
              flow sets the orchestration condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Condition to Resume an Orchestration Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks whether the status of the Flow Orchestration Instance Related Obj record is
              Restarted or Fixed With Errors. If the status is Restarted or Fixed With Errors, the flow
              sets the orchestration condition to met. Otherwise, the flow sets the orchestration
              condition to not met.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Set Orchestration Conditions to Restart or Resume Flow Orchestration
              Instance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Checks the status of the Flow Orchestration Instance Related Obj record and determines
              whether to restart or resume the orchestration instance run.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Inactive</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e71 ">Onboarding: Resume Flow Orchestration Instances that are in the Fix Exceptions
              Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e74 ">Retrieves the status of the Flow Orchestration Instance Related Obj record and stores
              it in an output variable. If the status is Restarted, updates the status of the Flow
              Orchestration Inst Related Obj record to In Progress.</td>

            <td data-label="Default Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d69476e77 ">Active</td>

          </tr>
        </tbody>
      </table>