---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 439c0a40accc50bff0b4693846d16c34385995dcb49a53f78ec5cd1a908f6c09
title: "Example: Stage Management Plan for Application Form"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_example_stage_management_plan_for_application_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24423ff96da6ca429e5e80d96ae368815114a1ec69be6aa4c59122895c8b12d8
description: Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management Plan for Application Form

Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Object Stage Definitions

In this example, to create a stage definition, we use Application Form as the reference object and the Stage field as the reference object field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can create party profile stages that suit your business needs. However, using the stages recommended in the table ensures a smooth experience with the Digital Lending—India sample application. If you use different stages, you must adjust the default sample application accordingly. 

 
| Stage | Description |
| --- | --- |
| Initiated | The application form record is created. |
| Intake | The application intake process begins. |
| In Progress | The application intake or review is in progress. |
| Submitted | The application intake process is completed and the application form is submitted for further review.. |
| In Review | The application-related information is in review. |
| Detailed Data Entry | The collection and verification of details such as, loan asset, collateral, and other details associated with the applicant begins. |
| Underwriting | The application form is in review by an underwriter. |
| Approved | The application form record is approved. |
| Rejected | The application form record is rejected. |
| On Hold | The approval of the application form record is on hold. |
| Operations | The loan-related documents are verified and the details of loan repayment are collected. |
| Book to Core | The loan repayment details are verified and the loan application details are sent to the core banking system where the loan account is maintained. |

## Object Stage Transitions

Set the criteria for the application form record to move from one stage to another. This table shows the steps that you can run at each application form stage. The application form record moves from one stage to another only if the transition criteria are met and all steps in the stage are completed.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350604e236">From Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350604e239">To Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350604e242">Transition Criteria</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350604e245">Step Definition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d350604e248">Step Type With Reference Artifact</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d350604e236 ">Initiated</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Intake</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Submitted</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">The application intake process is completed.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Intake</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">In Progress</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">&nbsp;</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Submitted</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">The application intake process is completed.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">In Progress</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Submitted</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">The application intake process is completed.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Submitted</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">In Review</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Submitted</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Detailed Data Entry</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">&nbsp;</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Integration Defintion - Auto</p>
            <p style="margin-bottom:0;">DigitalLendingIndiaRCAdvancedIntegDef</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Submitted</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Detailed Data Entry</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">&nbsp;</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Integration Defintion - Auto</p>
            <p style="margin-bottom:0;">DigitalLendingIndiaPropertyTaxIntegDef</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">In Review</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Detailed Data Entry</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Collect and verify any additional information required before passing the application
            form for underwriting.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Detailed Data Entry</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">In Review</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Review additional information if required.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">In Review</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Underwriting</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Review and evaluate the application form.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Detailed Data Entry</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Underwriting</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Review and evaluate the application form.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d350604e236 ">Underwriting</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Approved</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">Underwriter reviews the eligibility and approves the final offer with terms.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Rejected</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">On Hold</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Negotiate the terms of the offer</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d350604e236 ">On Hold</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Approved</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">Underwriter reviews the eligibility and approves the final offer with terms.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Rejected</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>No step needed for this transition</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e236 ">Approved</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e239 ">Operations</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e242 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Review the loan-related documents and loan repayment details.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d350604e236 ">Operations</td>

          <td data-label="To Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d350604e239 ">Book to Core</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d350604e242 ">The repayment details are collected.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Verify Indian Financial System Code (IFSC).</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Integration Defintion - Auto</p>
            <p style="margin-bottom:0;">DigitalLendingIndiaIFSCCodeCheckIntegDef
              integration definition</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Verify bank account details.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Integration Defintion - Auto</p>
            <p style="margin-bottom:0;">DigitalLendingIndiaBankAcctVerificationIntegDef
              integration definition</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e245 ">Update the related Opportunity to Closed Won, update the Account Type to Customer, and
            create a Party Financial Asset for the loan asset. Make a callout to the core banking
            system.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d350604e248 ">
            <p>Auto-launched Flow</p>
            <p style="margin-bottom:0;">Flow with the label Digital Lending—India: Perform
              Application Form Post-Evaluation Actions</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Create a Stage Management Configuration for Application Form Record Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5)**  
    Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.

#### See Also

- [Create a Stage Management Configuration for Application Form Record Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.")