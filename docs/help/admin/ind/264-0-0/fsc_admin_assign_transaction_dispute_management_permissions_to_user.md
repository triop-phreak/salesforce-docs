---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f5e77fc70734cccf93bcf17ac6b847a7db33cf47ea786e1ec9904de44f33641
title: Assign Transaction Dispute Management Permissions to User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_transaction_dispute_management_permissions_to_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_transaction_dispute_management_permissions_to_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0756fa16c6f33cb15bd0205f3890fe0579680316c761a679027bbc5a788079a1
description: Assign the relevant permission sets, and configure object and field-level security for the Case object and other dispute-related objects. These settings authorize users to capture dispute details, see merchant alerts, and initiate chargebacks.
products:
  - Financial Services
release: "264"
---
# Assign Transaction Dispute Management Permissions to User

Assign the relevant permission sets, and configure object and field-level security for the Case object and other dispute-related objects. These settings authorize users to capture dispute details, see merchant alerts, and initiate chargebacks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d330046e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e69 ">To set field-level security and to edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e69 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission sets.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click a user’s name.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, select and add OmniStudio User, Industry Service Excellence, Financial Services Cloud Standard, and Financial Services Cloud Extension or FSC Service permission sets.
    5. Save your changes.
2. Update field-level security.
    1. In Setup, go to **Object Manager**.
    2. Locate each of the objects listed in this task and click **Fields & Relationships**.
    3. For each object and field, update the field-level security as shown in this table for all the profiles that use Transaction Dispute Management.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330046e207">OBJECT</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330046e210">FIELD</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330046e213">FIELD-LEVEL SECURITY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d330046e207 ">Case</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Case Source</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Account Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d330046e207 ">Dispute</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Account</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Actual Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Approved Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Assessment</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Cancellation Requested</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Reissue Requested</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Case</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Subtype</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Disputed Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Financial Account</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Received Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="49" style="vertical-align:top;" headers="d330046e207 ">DisputeItem</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Approved Provisional Credit</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="49" style="vertical-align:top;" headers="d330046e213 ">
                      <p>For the profiles using Transaction Dispute Management,
                        select <strong class="uicontrol">Visible</strong> and deselect
                        <strong class="uicontrol">Read-Only</strong>.
                      </p>
                      <p>These fields are read-only by default,
                        and are populated by an external system that integrates with Transaction
                        Dispute Management.</p><a name="fsc_admin_assign_transaction_dispute_management_permissions_to_user__ul_h14_z2r_ddc"><!-- --></a>
                      <ul id="fsc_admin_assign_transaction_dispute_management_permissions_to_user__ul_h14_z2r_ddc">
                        <li>Transaction ID</li>

                        <li>Transactions API Search Result</li>

                        <li>Transactions API Clearing And Settlement Result</li>

                        <li>Transactions API Authorization Result</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Last Four Digit</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Six Digit BIN</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Disputed Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Enrichment Provider</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Fund Flow Direction</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Address</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Category</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Logo URL</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant URL</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Provisional Credit Approver</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Provisional Credit Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Provisional Credit Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Receiver BIN</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Sender BIN</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Code</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Currency Code</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction ID</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Validation Outcome</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Validation Outcome Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Claim Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Clearing Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Authorization Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transactions API Search Result</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transactions API Clearing And Settlement Result </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transactions API Authorization Result</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Clearing Merchant Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Present</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Acquirer Reference Number</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network Transaction Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Search Extended Result</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Details</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Merchant Details</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network Fraud Report Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network Fraud Category</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network Fraud Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network Case Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Group Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Data Source</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d330046e207 ">DisputeItemMerchantAlert</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Alert Delivery Status</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Alert Delivery Status Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Alert Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Item</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Disputed Transactions Batch Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Disputed Transactions Batch Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Outcome</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Outcome Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Outcome Update Date Time</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Refund Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Source</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="20" style="vertical-align:top;" headers="d330046e207 ">DisputeItemChargeback</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Item</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="20" style="vertical-align:top;" headers="d330046e213 ">
                      <p>For the profiles using Transaction Dispute Management,
                        select <strong class="uicontrol">Visible</strong> and deselect
                        <strong class="uicontrol">Read-Only</strong>.
                      </p>
                      <p>These fields are read-only by default,
                        and are populated by an external system that integrates with Transaction
                        Dispute Management.</p><a name="fsc_admin_assign_transaction_dispute_management_permissions_to_user__ul_qxs_vmr_ddc"><!-- --></a>
                      <ul id="fsc_admin_assign_transaction_dispute_management_permissions_to_user__ul_qxs_vmr_ddc">
                        <li>Chargeback Identifier</li>

                        <li>Chargeback Reference Number</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Transaction Settlement Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status Update Date Time</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Document Required</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Partial Chargeback</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Brand</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Refund Received</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Reference Number</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Document Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reject Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Amount</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Created Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Amount Currency</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Response</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Chargeback Response Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d330046e207 ">DisputeReason</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Subcode</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Subcode Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Payment Network</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Card Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Active</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Subtype</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Valid From Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Valid To Date</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Document Required</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d330046e207 ">DisputeQueueJobRun</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Start Date Time</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">End Date Time</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Retrieved Claim Count</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Retrieved Page Count</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Queue Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Flow Interview</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Job Run Information</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d330046e207 ">DisputeItemQueueResponse</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Queue Job Run</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Item</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Queue Name</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Queue Response</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Response Processing Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="19" style="vertical-align:top;" headers="d330046e207 ">DisputeItemArbitration</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Amount</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="19" style="vertical-align:top;" headers="d330046e213 ">For the profiles using Transaction Dispute Management,
                      select <strong class="uicontrol">Visible</strong> and deselect
                      <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Description</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Item</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Dispute Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Document Upload Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">External Case Identifier</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Escalted</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Updated</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Memo</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reason Code Update Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Role</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Status</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Type</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Arbitration Response</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Reject Reason</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Appeal</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Favored Party</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Withdrawn By</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d330046e210 ">Arbitration Amount Currency Code</td>

                  </tr>
                </tbody>
              </table>
3. Assign object permissions.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile that you’re editing, and click **Edit**.
    3. Under Standard Object Permissions, locate these objects and assign the Read, Create, Edit, and View All Records permissions.
        
        | OBJECT |
        | --- |
        | Cases |
        | Disputes |
        | Dispute Items |
        | Dispute Item Merchant Alerts |
        | Dispute Item Chargebacks |
        | Dispute Reasons |
        | Dispute Queue Job Runs |
        | Dispute Item Queue Responses |
        | Service Catalog Requests |
        | Service Catalog Item Dependencies |
        | Service Catalog Request Related Items |
        | Document Checklist Items |
        | Assessments |
        | Assessment Questions |
        | Assessment Question Responses |
        | Dispute Item Arbitrations |
    4. Save your changes.
    5. Repeat these steps for other profiles that are relevant for dispute intake or fulfillment.