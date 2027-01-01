---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44545ea13af2261733e1ce44987dfe312d07fab79aa4e5e0a3a83e2bd1ead73f
title: "Example: Stage Management Plan for Application Form"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_loan_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_loan_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fe90850c2cfed9d96c72134597d1a39c5e61b593fd007cbd54b525aec54d141
description: Define stages for the application form product object for unsecured loans. Use Stage Management to configure conditions for record transitions. Specify actions for when the record reaches a stage.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management Plan for Application Form

Define stages for the application form product object for unsecured loans. Use Stage Management to configure conditions for record transitions. Specify actions for when the record reaches a stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Object Stage Definitions

In this example, to create a stage definition, we use Application Form Product as the reference object and the Stage field as the reference object field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Define transition criteria and step definitions that align with your business needs. To use the Digital Lending sample application without modification, follow the recommended criteria and step definitions in the table. If you use different criteria, adjust the default sample application. 

 
| Stage | Description |
| --- | --- |
| Application Intake | The application intake process begins. |
| Submitted | The application intake process is completed and the application form is submitted for further review.. |
| In Review | The application-related information is in review. |
| Auto Approved | The application is automatically approved based on specific conditions. |
| Underwriter Approved | The underwriter has approved the loan application. |
| Underwriter Rejected | The underwriter has rejected the application for the loan. |
| On Hold | The approval of the application form record is on hold and requires additional information to proceed. |
| Need more info | The approval of the application form record is on hold and require more info to process the application. |
| Book to Core | The underwriter verifies loan repayment details and the loan application details are sent to the banking system where the loan account is maintained. |
| Contract Generation | The loan contract and offer letters are generated for sharing with the customer. |

## Object Stage Transitions

Set the criteria for the application form record to move from one stage to another. This table shows the steps that you can run at each application form stage. The application form record moves from one stage to another only if the transition criteria is met and all steps in the stage are completed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can define transition criteria and step definitions that suit your business needs. However, by using the transition criteria and the step definitions recommended in the table provides a smooth experience with the Digital Lending sample application. If you use different criteria and step definitions, you must adjust the default sample application accordingly.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29381e214">From Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29381e217">To Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29381e220">Transition Criteria</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29381e223">Step Definition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29381e226">Step Type With Reference Artifact</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e214 ">Application Intake</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Submitted</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">The application intake process is complete.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>No steps are needed for this transition.</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e214 ">Submitted</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">In Review</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">Verify required documents, run a credit pull, and analyze the financial
            statement.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>Auto-launched Flow</p>
            <p>Integration Definition - Auto</p>
            <p style="margin-bottom:0;">Integration Definition - Auto</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d29381e214 ">In Review</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Underwriter Approved</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">The underwriter reviews the eligibility and approves the final offer with
            terms.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">Add Terms and Conditions</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p style="margin-bottom:0;">Screen Flow</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Need more info</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">The underwriter needs more documents for approval.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">Open an Omniscript to collect documents</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">Omniscript</td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Underwriter Rejected</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>No steps are needed for this transition.</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Auto Approved</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">The requested amount is less than $50,000, and the requested term is 12 months or
            more.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>No steps are needed for this transition.</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d29381e214 ">On Hold</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Underwriter Approved</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">The underwriter reviews the eligibility and approves the final offer with
            terms.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>No steps are needed for this transition.</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Rejected</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">No transition plan</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>No steps are needed for this transition.</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e214 ">Underwriter Approved</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Contract Generation</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">No transition criteria</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">Review the loan-related documents and loan repayment details.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p>Manual Task</p>
            <p style="margin-bottom:0;">No reference artifact</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e214 ">Contract Generation</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e217 ">Book to Core</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e220 ">Collect the repayment details.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e223 ">Verify bank account details.</td>

          <td data-label="Step Type With Reference Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d29381e226 ">
            <p style="margin-bottom:0;">Integration Definition - Auto</p>
          </td>

        </tr>
      </tbody>
    </table>