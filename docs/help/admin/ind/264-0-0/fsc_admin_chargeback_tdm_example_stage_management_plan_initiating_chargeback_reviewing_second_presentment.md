---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61cc2e3373379bd8d43e541a6fc64453dc7ef98d0957f012365aa8de71e94116
title: "Example: Stage Management Plan for Mastercard Transaction Dispute Resolution"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_example_stage_management_plan_initiating_chargeback_reviewing_second_presentment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_example_stage_management_plan_initiating_chargeback_reviewing_second_presentment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76501910bce42d3880957c5d5c19ed2e4684f05cd1a7702945af30d0f16d3031
description: Managing the lifecycle of a chargeback process can be complex without a structured system to track the progress and status changes. Use Stage Management to define the stages in a chargeback process. Then, define the transition criteria for the chargeback process to move from one stage to another, and add the steps to be performed when the chargeback process moves to a particular stage.
products:
  - Financial Services
release: "264"
---
# Example: Stage Management Plan for Mastercard Transaction Dispute Resolution

Managing the lifecycle of a chargeback process can be complex without a structured system to track the progress and status changes. Use Stage Management to define the stages in a chargeback process. Then, define the transition criteria for the chargeback process to move from one stage to another, and add the steps to be performed when the chargeback process moves to a particular stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Object Stage Definitions

Define the stages for the objects involved in the chargeback process. In Transaction Dispute Management, the chargeback process is orchestrated around the Dispute Item object. In this example, we use Dispute Item as the reference object and the Status field as the reference object field to create a stage definition.

 
| Dispute Item Stage | Description |
| --- | --- |
| Submitted | The transaction dispute request is captured and submitted. |
| Chargeback Initiated | The chargeback initiation process begins. |
| Second Presentment Received | The acquirer disputes the chargeback raised by the issuer. |
| Second Presentment Accepted | The issuer accepts the second presentment raised by the acquirer. |
| Prepare for Pre-Arbitration | The issuer rejects the second presentment and the dispute enters the pre-arbitration phase. |
| Initiate Pre-Arbitration | The pre-arbitration initiation process begins. |
| Fetch Pre-Arbitration Claim Details | The details of an existing claim, along with any related pre-arbitration or arbitration cases, are retrieved. |
| Review Pre-Arbitration | The issuer reviews the details collected for initiating pre-arbitration. The issuer can either accept pre-arbitration and close the dispute or escalate the case to arbitration. |
| Escalate To Arbitration | The dispute wasn’t resolved during pre-arbitration, and the issuer escalates the case to arbitration. |
| Closed | The issuer accepts financial responsibility and closes the dispute during pre-arbitration. |
| Pre-Arbitration Accepted | The issuer accepts financial responsibility for the dispute. |
| Initiate Arbitration | The arbitration initiation process begins. |

## Object Stage Transitions

Set the transition criteria for the dispute item record to move from one chargeback stage to another. This table shows some transition plans that you can run at each stage of the chargeback process. During the chargeback process, the dispute item record moves from one stage to the next only if the transition criteria are met and all steps in the stage are completed.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142704e226">From Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142704e229">To Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142704e232">Transition
              Criteria</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142704e235">Step Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142704e238">Step Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d142704e226 ">Submitted</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d142704e229 ">Chargeback Initiated</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Search for and retrieve the information about a disputed transaction from the
              Mastercom system.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">
              <p>Review the details of the disputed transaction, and confirm if the dispute case owner
                wants to proceed with the claim creation.</p>
              <p style="margin-bottom:0;">If the case owner rejects the claim, the dispute item record is moved to the Closed
                stage.</p>
            </td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Screen Flow</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Create a claim for the disputed transaction.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the clearing details for the disputed transaction that’s associated with the
              claim.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the authorization details for the disputed transaction that’s associated with
              the claim.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Review the chargeback details and the associated reason codes and subcodes.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Omniscript</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Create a chargeback for the disputed transaction that’s associated with the
              claim.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Submitted</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Resolved</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition plan</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Submitted</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Invalid</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition plan</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d142704e226 ">Chargeback Initiated</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d142704e229 ">Second Presentment Received</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the claim details that are associated with the disputed transaction.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the documents that are associated with any type of chargeback.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Acknowledge the second presentment raised by an acquirer for a chargeback.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Review the claim details and accept or reject the second presentment.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Screen Flow</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Chargeback Initiated</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Submitted</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition plan</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Chargeback Initiated</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Closed</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition plan</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Second Presentment Received</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Second Presentment Accepted</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition plan</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Second Presentment Received</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Prepare for Pre-Arbitration</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Collect the details required for initiating pre-arbitration for a disputed transaction
              that wasn’t resolved during the second presentment.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Omniscript</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d142704e226 ">Prepare for Pre-Arbitration</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d142704e229 ">Initiate Pre-Arbitration</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">File a pre-arbitration case for the disputed transaction.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the status of documents associated with the pre-arbitration case.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Auto</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Prepare for Pre-Arbitration</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Initiate Arbitration</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">File an arbitration case for the disputed transaction.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition Manual</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Initiate Pre-Arbitration</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Fetch pre-arbitration claim details</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve the details for an existing claim, including any pre-arbitration or
              arbitration cases with which the claim is associated.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition - Auto</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d142704e226 ">Fetch pre-arbitration claim details</td>

            <td data-label="To Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d142704e229 ">Review Pre-Arbitration</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Retrieve all the documents associated with a pre-arbitration case, in a desired
              format.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition - Auto</td>

          </tr>
          <tr class="">
            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Review the details collected for initiating pre-arbitration.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Omniscript</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Fetch pre-arbitration claim details</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Pre-Arbitration Accepted</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition criteria</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Review Pre-Arbitration</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Escalate to Arbitration</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">Act on a case filing, for example, to escalate a pre-arbitration case to
              arbitration.</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">Integration Definition - Auto</td>

          </tr>
          <tr class="">
            <td data-label="From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e226 ">Review Pre-Arbitration</td>

            <td data-label="To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e229 ">Closed</td>

            <td data-label="Transition Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e232 ">No transition criteria</td>

            <td data-label="Step Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e235 ">No transition criteria</td>

            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d142704e238 ">-</td>

          </tr>
        </tbody>
      </table>