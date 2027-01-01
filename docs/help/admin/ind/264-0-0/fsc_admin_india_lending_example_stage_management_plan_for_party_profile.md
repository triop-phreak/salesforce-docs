---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ac92bd20c4c333217e40860d9a6b20e45457b41c16ce294b8a1073feb1c2280
title: "Example: Stage Management Plan for Party Profile"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_example_stage_management_plan_for_party_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f7c47776deda4168267fc1db8721d34b93982843e38bcb24f9ce26faccfa26
description: Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management Plan for Party Profile

Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Object Stage Definitions

In this example, to create a stage definition, we use Party Profile as the reference object and the Stage field as the reference object field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can create party profile stages that suit your business needs. However, using the stages recommended in the table ensures a smooth experience with the Digital Lending—India sample application. If you use different stages, you must adjust the default sample application accordingly. 

 
| Stage | Description |
| --- | --- |
| Initiated | The party profile review process begins. |
| Identity Verification | The party profile’s identity verification begins. |
| Risk Screening | The risk assessment of the party profile begins. |
| Document Validation | The validation of the documents submitted by the party profile begins. |
| Risk Assessment | The overall risk evaluation of the party profile begins. |
| Approval | The party profile record awaits approval. |
| Approved | The party profile record is approved. |
| Rejected | The party profile record is rejected. |
| On Hold | The approval of the party profile record is on hold. |

## Object Stage Transitions

Set the criteria for the party profile record to move from one stage to another. This table shows the steps that you can run at each party profile stage. The party profile record moves from one stage to another only if the transition criteria are met and all steps in the stage are completed.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146555e207">From Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146555e210">To Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146555e213">Transition Criteria</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146555e216">Step Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146555e219">Step Type With Reference Artifact</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d146555e207 ">Initiated </td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d146555e210 ">Identity Verification</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Verify PAN details and match with Party Profile name.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Omniscript</p>
              <p style="margin-bottom:0;">DigitalLendingIndia_ExecuteNameMatchPANAuthentication
                Omniscript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Match address from Aadhaar with permanent address.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion - Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaAddressMatchIntegDef
                integration definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Check the applicant’s emails for any signs of fraud or suspicious activity.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion -
                Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaEmailFraudCheckIntegDef</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Validate if the entered PAN is the same as the PAN mentioned in the uploaded file of
              PAN card.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion -
                Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaKycOcrPlusIntegDef</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Verify the authenticity of the applicant’s email address.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion -
                Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaEmailAdvancedAuthIntegDefedit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Identity Verification</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Risk Screening</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">Check if at least one party identity verification record exists with status as
              Completed and result as Accepted.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Initiate Anti-Money Laundering (AML) screening.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion - Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaAMLScreeningIntegDef
                integration definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Risk Screening</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Document Validation</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">Check if at least one party screening summary record exists with status as Completed
              and screening decision as Accepted.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Assign the documents verification tasks to your mid-office agents to manually verify
              the uploaded documents.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Document Validation</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Risk Assessment</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">Check if all requested documents are uploaded and validated.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Risk Assessment</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Approval</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Trigger an approval process with tasks assigned to approvers.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Auto-launched Flow</p>
              <p style="margin-bottom:0;">Flow with the label Digital Lending—India: Submit Party
                Profile Approval</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Approval</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Approved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Approval</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Rejected</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">Approval</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">On Hold</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Approved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Rejected</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Risk Screening</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Initiate Anti-Money Laundering (AML) screening.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Integration Defintion - Auto</p>
              <p style="margin-bottom:0;">DigitalLendingIndiaAMLScreeningIntegDef
                integration definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Document Validation</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Assign the documents verification tasks to your mid-office agents to manually verify
              the uploaded documents.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Manual Task</p>
              <p style="margin-bottom:0;">No reference artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146555e210 ">Risk Assessment</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">Check if all the party identity verification and party screening summary records
              associated with the applicant are in completed status. Check if the result of all the party
              identity verification steps is accepted and the screening decision of the party screening
              summary is Clear.</td>

            <td data-label="Step Definition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146555e216 ">No transition plan</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146555e219 ">
              <p>No step needed for this transition</p>
              <p style="margin-bottom:0;">No reference
                artifact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">Check if the credit score, employment industry and employment type in the party
              profile record are populated.</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e207 ">On Hold</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e210 ">Approval</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e213 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e216 ">Trigger an approval process with tasks assigned to approvers.</td>

            <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d146555e219 ">
              <p>Auto-launched Flow</p>
              <p style="margin-bottom:0;">Flow with the label Digital Lending—India: Submit Party
                Profile Approval</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5)**  
    Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.

#### See Also

- [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.")