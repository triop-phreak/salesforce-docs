---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c34bf02ff045e6a7e3c7d5bc7b4b0355a72463dc7c2ef980c651b3c7cd6f497
title: "Example: Stage Management for Customer Onboarding"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_stage_management_customer_onboarding_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_stage_management_customer_onboarding_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 562a2e1718682b70fb1530f0823f6cdc7ad3ba96034152b9d23d3df1e3bbace2
description: Use Stage Management to define the stages and transition criteria to onboard customers. Then, create a transition plan for a process to move from one stage to another. There are multiple Salesforce objects involved in the customer onboarding business process workflow.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management for Customer Onboarding

Use Stage Management to define the stages and transition criteria to onboard customers. Then, create a transition plan for a process to move from one stage to another. There are multiple Salesforce objects involved in the customer onboarding business process workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

Here's how Stage Management can simplify the stage transition process for the Application Form stages. The image shows the object stage values and stage transitions. Some of the stages and possible transitions are:

- The stage must change from Application Intake to Risk Screening.
- The status of the Approval stage can change to either Approved or Rejected.
- You can't change the status from the Rejected and Approved stages.

![The image shows the different stages of the Application Form object, including Application Intake, Risk Screening, Document Validation, Risk Assessment, Approval and Operations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/stage_management/stage_mgmt_application_form_stages.png)

## Stage Definition

When you onboard a prospective customer, you can create stage definitions for the objects involved in the customer onboarding process. The onboarding process is orchestrated around objects such as Application Form, Party Profile, Applicant, and Application Form Product. In this example, we use Application Form as the reference object to create a stage definition.

 
| Application Form Stage | Description |
| --- | --- |
| Application Intake | The application intake is in progress. |
| Risk Screening | The applicant's risk is being assessed. |
| Document Validation | The submitted documents are validated. |
| Risk Assessment | The applicant's overall risk is evaluated |
| Approval | The applicant record awaits approval. |
| Operations | The post-onboarding operations begin. |

## Stage Transitions

Set the transition criteria for the Application Form record to move from one stage to another. The table shows the possible transition plans that you can run at each stage of the onboarding process. When you onboard a prospect as a customer, the Application Form record moves from one stage to the next only if the transition criteria are met. The record moves only after the steps in the current stage are completed.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28177e190">From Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28177e193">To Stage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28177e196">Transition Criteria</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28177e199">Step Definition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28177e202">Step Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e190 ">Application Intake</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e193 ">Risk Screening</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e196 ">All required fields on the application form are filled.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Invoke a risk screening process based on the information provided. For example, income
            verification and address verification.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Integration Definition</td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e190 ">Risk Screening</td>

          <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e193 ">Document Validation</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e196 ">Check if the risk score is within the acceptable range.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Assign the document verification tasks to your mid-office agents to manually verify the
            uploaded documents.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Manual Task</td>

        </tr>
        <tr class="">
          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Invoke the integration definitions to automatically initiate employee
            verification.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Integration Definition</td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e190 ">Document Validation</td>

          <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e193 ">Risk Assesment</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e196 ">Check if all requested documents are uploaded and validated.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Initiate the risk assessment based on the application form data.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Auto-launched Flow</td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e190 ">Risk Assessment</td>

          <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e193 ">Approval</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e196 ">Risk assessment is complete with an acceptable risk assessment
            category.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Request a confirmation that all Party Profile information is validated.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Screen Flow</td>

        </tr>
        <tr class="">
          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Trigger an approval process with tasks assigned to approvers.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Autolaunched Flow</td>

        </tr>
        <tr class="">
          <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e190 ">Approval</td>

          <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e193 ">Operations</td>

          <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28177e196 ">Application Form record is approved.</td>

          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Verify the account setup in the bank's system.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Autolaunched Flow</td>

        </tr>
        <tr class="">
          <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e199 ">Initiate callouts for operational activities such as generating a Welcome Letter and
            dispatching the Welcome Kit.</td>

          <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28177e202 ">Integration Definition</td>

        </tr>
      </tbody>
    </table>