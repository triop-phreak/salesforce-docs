---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36251bcb9432d487fb25aceb08b7a45fad05f424fe7f428887eb9fb5adde4db3
title: "Example: Stage Management Plan for Applicant"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_example_stage_management_plan_for_applicant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_applicant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7cb31104075a0541143cc3751e279b392ade0da1a55a70d9fa41d2de58a674d
description: Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management Plan for Applicant

Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Object Stage Definitions

In this example, to create a stage definition, we use Applicant as the reference object and the Stage field as the reference object field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can create applicant stages that suit your business needs. However, using the stages recommended in the table ensures a smooth experience with the Digital Lending—India sample application. If you use different stages, you must adjust the default sample application accordingly.

 
| Stage | Description |
| --- | --- |
| In Review | The applicant’s review process begins. |
| Evaluation | The applicant's information is reviewed and evaluated for the loan eligibility analysis. |
| Document Validation | The validation of the documents submitted by the applicant begins. |
| Risk Assessment | The overall risk evaluation of the applicant begins. |
| Approved | The applicant record is approved. |
| Rejected | The applicant record is rejected. |
| On Hold | The approval of the applicant record is on hold. |

## Object Stage Transitions

Set the criteria for the party profile record to move from one stage to another. This table shows the steps that you can run at each applicant stage. The applicant record moves from one stage to another only if the transition criteria are met and all steps in the stage are completed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can define transition criteria and step definitions that suit your business needs. However, using the transition criteria and the step definitions recommended in the table ensures a smooth experience with the Digital Lending—India sample application. If you use different criteria and step definitions, you must adjust the default sample application accordingly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147626e189">From Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147626e192">To Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147626e195">Transition Criteria</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147626e198">Step Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147626e201">Step Type With Reference Artifact</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e189 ">In Review</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e192 ">Evaluation</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Verify Employment Details.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Integration Defintion -
                Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaEmploymentVerificationIntegDef integration
                definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Initiate field investigation for employment (optional).</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e189 ">Evaluation</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Document Validation</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Assign the documents verification tasks to your mid-office agents to manually verify
              the uploaded documents.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">In Review</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Revert to In Review stage and assign a manual task to Relationship Manager if further
              information needs to be collected before evaluation.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d147626e189 ">Document Validation</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d147626e192 ">Risk Assessment</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Check if all requested documents are uploaded and validated.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d147626e198 ">Initiate risk assessment based on the applicant’s data.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d147626e201 ">
              <p>Auto-launched Flow</p>
              <p style="margin-bottom:0;">Flow with the label Digital Lending–India:
                Assess Party Profile Risk Category</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Check if all the party identity verification and party screening summary records
              associated with the applicant are in completed status. Check if the result of all the party
              identity verification steps is accepted and the screening decision of the party screening
              summary is Clear.</td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Check if the credit score, employment industry and employment type in Party Profile
              record are populated.</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">Risk Assessment</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Approved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Update the stage of the applicant to Approved.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">Risk Assessment</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Approved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Update the stage of the applicant to Approved.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">Risk Assessment</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">On Hold</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Risk category is not high for the party profile risk record that’s associated with the
              party profile record.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Rejected</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Document Validation</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">Assign the documents verification tasks to your mid-office agents to manually verify
              the uploaded documents.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e189 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e192 ">Risk Assessment</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Check if all the party identity verification and party screening summary records
              associated with the applicant are in completed status. Check if the result of all the party
              identity verification steps is accepted and the screening decision of the party screening
              summary is Clear.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e198 ">Initiate risk assessment based on the applicant’s data.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147626e201 ">
              <p>Auto-launched Flow</p>
              <p style="margin-bottom:0;">Flow with the label Digital Lending–India:
                Assess Party Profile Risk Category</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">Check if the credit score, employment industry and employment type in the party
              profile record are populated.</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e189 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e192 ">Approved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e195 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e198 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d147626e201 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create a Stage Management Configuration for Applicant Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_applicant_stages.htm&release=264.0.0&type=5)**  
    Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an applicant record in a loan origination workflow.

#### See Also

- [Create a Stage Management Configuration for Applicant Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_applicant_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an applicant record in a loan origination workflow.")