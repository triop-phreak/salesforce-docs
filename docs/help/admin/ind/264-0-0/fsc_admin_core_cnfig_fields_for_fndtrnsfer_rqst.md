---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96cf21a0aadf20fbadb21beba8ca914a83ae21411d4049721c0b906ae79f39c5
title: Configure Required Fields for Fund Transfer Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_cnfig_fields_for_fndtrnsfer_rqst.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_cnfig_fields_for_fndtrnsfer_rqst.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139249065280b9b96ff9dda1f0cfb1b705b26a3d162a8e0f55b0b00f9ce5743e
description: To indicate the transfer type, frequency, and status of a fund transfer request, activate the picklist values. Complete this step only if you're using FSC Standard objects. If you use FSC Managed Package objects, create a custom object to handle fund transfer requests.
products:
  - Financial Services
release: "264"
---
# Configure Required Fields for Fund Transfer Request

To indicate the transfer type, frequency, and status of a fund transfer request, activate the picklist values. Complete this step only if you're using FSC Standard objects. If you use FSC Managed Package objects, create a custom object to handle fund transfer requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148660e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e71 ">To create custom fields and activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e71 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e71 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

- Make sure to set field-level security for all the Fund Transfer Request fields.

Activate picklist values.

1. From Setup, in the Quick Find box, click **Object Manager**, and then select **Fund Transfer Request**.
2. Select **Fields & Relationships**.
3. For each field, add these picklist values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:60.317460317460316%">
                <col style="width:39.682539682539684%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148660e160">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148660e163">picklist value</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e160 ">Status</td>

                  <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e163 ">
                    <ul>
                      <li>Draft</li>

                      <li>Completed</li>

                      <li>Failed</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e160 ">Transfer Type</td>

                  <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e163 ">
                    <ul>
                      <li>One-Time</li>

                      <li>Recurring</li>

                      <li>Internal to Internal One-Time Loan Payment</li>

                      <li>Internal to Internal One-Time Own Account Transfer</li>

                      <li>Internal to Internal One-Time Credit Card Payment</li>

                      <li>
                        <p>Internal to External One-Time Loan Payment</p>
                      </li>

                      <li>Internal to External One-Time Own Account Transfer</li>

                      <li>Internal to External One-Time Credit Card Payment</li>

                      <li>External to Internal One-Time Loan Payment</li>

                      <li>External to Internal One-Time Own Account Transfer</li>

                      <li>External to Internal One-Time Credit Card Payment</li>

                      <li>Internal to Internal Recurring Duration-based Own Account Transfer</li>

                      <li>Internal to Internal Recurring Installment-based Own Account Transfer</li>

                      <li>Internal to Internal Recurring Duration-based Loan Payment</li>

                      <li>Internal to Internal Recurring Installment-based Loan Payment</li>

                      <li>Internal to Internal Recurring Duration-based Credit Card Payment</li>

                      <li>Internal to Internal Recurring Installment-based Credit Card Payment</li>

                      <li>Internal to External Recurring Duration-based Own Account Transfer</li>

                      <li>Internal to External Recurring Installment-based Own Account Transfer</li>

                      <li>Internal to External Recurring Duration-based Loan Payment</li>

                      <li>Internal to External Recurring Installment-based Loan Payment</li>

                      <li>Internal to External Recurring Duration-based Credit Card Payment</li>

                      <li>Internal to External Recurring Installment-based Credit Card Payment</li>

                      <li>External to Internal Recurring Duration-based Own Account Transfer</li>

                      <li>External to Internal Recurring Installment-based Own Account Transfer</li>

                      <li>External to Internal Recurring Duration-based Loan Payment</li>

                      <li>External to Internal Recurring Installment-based Loan Payment</li>

                      <li>External to Internal Recurring Duration-based Credit Card Payment</li>

                      <li>External to Internal Recurring Installment-based Credit Card Payment</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e160 ">Frequency</td>

                  <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e163 ">
                    <ul>
                      <li>Monthly</li>

                      <li>Quarterly</li>

                      <li>Half-Yearly</li>

                      <li>Annually</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e160 ">Recurring Payment Option</td>

                  <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d148660e163 ">
                    <ul>
                      <li>Balance from Last Statement</li>

                      <li>Total Amount Due</li>

                      <li>Minimum Payment</li>

                      <li>Principal Balance</li>

                      <li>Custom Amount</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
4. Save your changes.