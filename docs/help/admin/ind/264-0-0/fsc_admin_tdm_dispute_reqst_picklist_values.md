---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc4d272db362151c24361272a24f291f36e1db0223d4c19d19d887aa111139c3
title: Dispute Request Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_dispute_reqst_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_dispute_reqst_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d524c8a359e4645f02831c23b09bb230a9d4acd4bf337fba1ac5bc5c522dac72
description: To configure Transaction Dispute Management, make sure that your Salesforce org contains the standard and network-specific picklist values. Add these values to the corresponding objects and fields during setup.
products:
  - Financial Services
release: "264"
---
# Dispute Request Picklist Values

To configure Transaction Dispute Management, make sure that your Salesforce org contains the standard and network-specific picklist values. Add these values to the corresponding objects and fields during setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Case Object

Add the picklist values for the Status field in the Case object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e73">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e76">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d246082e73 ">Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e76 ">In Review</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e76 ">Submitted</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e76 ">Resolved</td>

          </tr>
        </tbody>
      </table>

## Dispute Object

Add the picklist values for the Dispute Type and Dispute Subtype fields in the Dispute object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e125">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e128">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d246082e125 ">DisputeType</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Fraud</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Processing Error</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Consumer Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d246082e125 ">Dispute Subtype</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Undelivered Product or Service</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Failed Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Refund Not Processed</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Products or Services Not as Described</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Defective Product</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Charged Multiple Times</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Outstanding Charge on Original Payment Method</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Overcharged</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Account Debited but No Cash Dispensed by ATM</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Fraudulent Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Disclosed OTP, Card, or Account Details</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e128 ">Lost or Stolen Card</td>

          </tr>
        </tbody>
      </table>

## Dispute Item Object

Add these picklist values for the Status, Validation Outcome, and Fund Flow Direction fields in the Dispute Item object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e254">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e257">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d246082e254 ">Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Submitted</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Settled</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Closed</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Resolved</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Invalid</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">In Review</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Rejected</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">No longer disputed</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d246082e254 ">Validation Outcome</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Automatic write-off</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Eligible</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">Invalid</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d246082e254 ">Fund Flow Direction</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">INFLOW</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e257 ">OUTFLOW</td>

          </tr>
        </tbody>
      </table>

## Dispute Item Object (Mastercom)

If you're integrating with Mastercom, add these picklist values for the Status field in the Dispute Item object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e374">Filed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e377">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d246082e374 ">Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Second Presentment Received</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Second Presentment Accepted</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Fetch Pre-Arbitration Claim Details</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Initiate Arbitration</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Escalate To Arbitration</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Prepare for Pre-Arbitration</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">First Chargeback Initiated</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Review Pre-Arbitration</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e377 ">Pre-Arbitration Accepted</td>

          </tr>
        </tbody>
      </table>

## Dispute Item Merchant Alert

Add these picklist values for the Type, Refund Status, Outcome, Dispute Transaction Batch Status, and Alert Delivery Status fields in the Dispute Item Merchant Alert object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e464">Filed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246082e467">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d246082e464 ">Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 "> Confirmed Fraud </td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Consumer Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d246082e464 ">Refund Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Not Settled</td>

          </tr>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d246082e464 ">Outcome</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Resolved</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Previously Refunded</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Unresolved</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Not Found</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d246082e464 ">Dispute Transaction Batch Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">IN PROGRESS</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">PROCESSED</td>

          </tr>
          <tr class="">
            <td data-label="Filed" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d246082e464 ">Alert Delivery Status</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Delivered</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Undelivered</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Failed</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Ignored</td>

          </tr>
          <tr class="">
            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d246082e467 ">Updated</td>

          </tr>
        </tbody>
      </table>