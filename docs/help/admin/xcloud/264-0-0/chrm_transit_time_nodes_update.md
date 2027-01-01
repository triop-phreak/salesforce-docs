---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26cff521b5222d5863695cc423bb1b768473e480ef5e43089e0b81ad75dd43ef
title: DPE Node Updates for Users Without Ship and Debit Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_transit_time_nodes_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_transit_time_nodes_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 361c6ff9984129a64fc168aa1322e8468ff3b73a87bebaa3db5274a19df1c3db
description: For users without Ship and Debit permissions, remove or update the following DPE nodes to ensure accurate price protection processing.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# DPE Node Updates for Users Without Ship and Debit Permissions

For users without Ship and Debit permissions, remove or update the following DPE nodes to ensure accurate price protection processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with Price Protection enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50795e65">DPE Node Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50795e68">Action Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50795e71">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Partner_Unsold_Inventory_Ledger</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">RebateClaimId</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Rebate_Claim</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete node</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">Delete the node</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Adjusted_Inventory_with_Price_Protection_Execution</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">PendingClaimBeforeEffectiveDate</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Eligible_Inventory_with_Reconciliation</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update node</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>Change primarySourceName to: Join_In_Transit_Aggregates_to_Unsold_Inventory</li>

                <li>Delete all fields from source Join_Eligible_Inventory_with_Pending_Claim_Counts</li>

                <li>Use fields from Join_Eligible_Inventory_with_Pending_Claim_Counts except for the
                  PendingClaimBeforeEffectiveDate field</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Eligible_Inventory_with_Pending_Claim_Counts</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete mode</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">Delete the node</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Filter_Inventory_for_Eligible_Pricing_and_Partner_Inventory_Ledger</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">RebateClaimId</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Inventory_Ledger_with_Rebate_Claims</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete node</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">Delete the node</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_PPELI_with_Unsold_Inventory_for_Location</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>PendingClaimBeforeEffectiveDate</li>

                <li>pendingClaimWarningMessage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_PPELI_with_Unsold_Inventory_for_Location_data</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>PendingClaimBeforeEffectiveDate</li>

                <li>pendingClaimWarningMessage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Price_Protection_Execution_Line_Item_with_Adjusted_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">PendingClaimBeforeEffectiveDate</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_Processed_Inventory_with_Price_Protection_Execution_Line_Item</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">PendingClaimBeforeEffectiveDate</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Filter_for_Pending_Claims_Before_Effective_Date</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete node</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">Delete the node</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Assign_Field_Values_to_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update and delete fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>For hasWarning field, change expression to: IF(({OnHoldLedgerCountBeforeEffectiveDate}
                  &gt; 0 || {ifPiirHasWarning} &gt; 0 ), true, false)</li>

                <li>Delete the field pendingClaimWarningMessage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Assign_Field_Values_to_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update expression</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">For allWarns field, change expression to:
              CONCAT({onHoldWarningMessage},{piirInProgreesWarningMessage})</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Group_PPELI_by_Partner_Unsold_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update and delete fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>For allwarns field, change expression to: IF(({OnHoldLedgerCountBeforeEffectiveDate} &gt;
                  0 || {ifPPELIHasInProgressPIIR} ==1) , true, false)</li>

                <li>Delete the field pendingClaimWarningMessage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Get_PPELI_Field_Values</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update and delete fields</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">
              <ul>
                <li>For allwarns field, change expression to: IF(({OnHoldLedgerCountBeforeEffectiveDate} &gt;
                  0 || {ifPPELIHasInProgressPIIR} ==1) , true, false)</li>

                <li>Delete the field pendingClaimWarningMessage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Get_Warning_Flag</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update expression</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">For allWarns field, change expression to:
              CONCAT({onHoldWarningMessage},{piirInProgreesWarningMessage})</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Join_PPELI_with_Unsold_Inventory_for_Location_data</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Update expression</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">For allWarns field, change expression to:
              CONCAT({onHoldWarningMessage},{piirInProgreesWarningMessage})</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Aggregate_Pending_Claims_by_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete node</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">Delete the node</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Group_PPELI_by_Partner_Unsold_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">PendingClaimBeforeEffectiveDate</td>

          </tr>
          <tr class="">
            <td data-label="DPE Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e65 ">Group_the_items_by_Partner_Unsold_Inventory</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Delete field</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e71 ">PendingClaimBeforeEffectiveDate</td>

          </tr>
        </tbody>
      </table>