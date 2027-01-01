---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ecefc6269c485cf0f64f85cf4b04d3eb45169a25dc624ebb735a784d3caffb5
title: Advanced Approvals for Salesforce Contracts Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_aa_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88860bff2dabf8a1c8d6bdfc85562b865ac18db5f9a67ce57861b2260f63eebd
description: Review contract-specific components, roles, and behaviors used in advanced approval workflows.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Advanced Approvals for Salesforce Contracts Components

Review contract-specific components, roles, and behaviors used in advanced approval workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For general Advanced Approvals concepts such as approval stages, routing logic, and Flow configuration, see [Advanced Approvals in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.approvals_advanced_approvals.htm&type=5&language=en_US).

## Core Components

 
| Property | Description |
| --- | --- |
| Contract Type Config | Maps contract types to approval flows and controls which flow runs during submission. If no configuration exists, contracts use standard approval behavior. |
| Approval Flow | Runs contract approval logic based on defined conditions |
| Apex Logic | Evaluates complex conditions within the approval flow |
| Approval Submission Record | Stores approval state and tracks approval actions |
| Contract Record | Stores contract status and lifecycle stage |

## Approval Actions by Persona

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25495e158">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25495e161">Available Actions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25495e164">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e158 ">Administrator</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e161 ">
              <ul>
                <li>Review </li>

                <li>Recall </li>

                <li>Cancel </li>

                <li>Override </li>

                <li>Reassign</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e164 ">
              <p style="margin-bottom:0;">Manages the approval process, including modifying assignments, stopping approvals, and
                handling exceptions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e158 ">Submitter</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e161 ">Recall</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e164 ">Calls back a submitted contract to make updates before resubmitting</td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e158 ">Approver</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e161 ">
              <ul>
                <li>Approve</li>

                <li>Reject </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25495e164 ">Reviews the contract and either approves or rejects it</td>

          </tr>
        </tbody>
      </table>

## Contract Lifecycle Behavior

 
| Action | Contract Behavior |
| --- | --- |
| Submit for Approval | Starts the approval process by invoking the approval flow mapped through Contract Type Config |
| Recall | Ends the approval process and returns the contract for updates. Configure a recall path in the approval flow to update contract status. |
| Cancel | Ends the approval process. Create a record-triggered flow on the Approval Submission record to update contract status. |
| Approve | Moves the contract to the next approval stage or completes the approval process. When all required approvals are complete, the contract advances to the next lifecycle stage based on the Flow configuration. |
| Reject | Sends the contract back for updates |

## Email Approval Behavior

 
| Capability | Description |
| --- | --- |
| Email Response | Replies with “approved” or “reject” in the first line of the email |
| Templates | Configures notification content by using text templates |
| Dynamic Data | Includes contract fields such as ID and pricing in notifications. |

Smart Approval Behavior

Smart approvals skip previously approved steps during resubmission based on configured conditions defined in the approval flow. This behavior reduces redundant approvals and improves processing efficiency.