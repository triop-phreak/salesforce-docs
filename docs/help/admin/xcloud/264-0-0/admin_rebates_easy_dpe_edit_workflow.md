---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a2de11c9dc4f3a6d1a3b6cbf24562a63f4a122bbc513512669d1e0b80cab8bf
title: Data Processing Engine Edits Prebuilt App Node Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_easy_dpe_edit_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0800b4e3921c35e38d74fb3154b3a70bcb0cce3406f0086e61ea7e071465318
description: Understand how the Data Processing Engine Edits for Rebates prebuilt app adds grouping and aggregation logic to a Data Processing Engine (DPE) definition.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Data Processing Engine Edits Prebuilt App Node Changes

Understand how the Data Processing Engine Edits for Rebates prebuilt app adds grouping and aggregation logic to a Data Processing Engine (DPE) definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

By default, the Aggregate by Member with Aggregate Item Details DPE template groups records by rebate type, member, and payout period. And, it aggregates Transaction Amount and Transaction Quantity fields by default.

When you use the prebuilt app to modify a DPE definition that’s cloned from the Aggregate by Member with Aggregate Item Details template, these nodes are modified.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40705e69">Node Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40705e72">Node Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40705e75">Modification</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Transaction Journal</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Data Source</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New custom fields added to the list of selected fields.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Rebate Member Product Aggregate</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Data Source</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New custom fields added to the list of selected fields.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Valid Activity Dated Journals with Program Rebate Type Product</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Join</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New aggregate fields added to the list of selected fields for the first node Filter
            Transaction Journals With Valid Activity Dates.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Look Up Existing Aggregate Data</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Join</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New aggregate fields added to the list of selected fields for both nodes.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Add Rebate Type and Payout Period to Transaction Journals</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Join</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New aggregate fields added to the list of selected fields for the first node Filter
            Journals By Usage Type.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Transaction Journal with Aggregate Reference Number </td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Join</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New aggregate fields added to the list of selected fields for the first node Filter
            Valid Transaction Journals For Rebate Types.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Valid Transaction Journals for Aggregate Item</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Join</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New aggregate fields added to the list of selected fields for the first node
            Transaction Journal with Aggregate Reference Number.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Compute New Or Updated Aggregate Records</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Formula</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">Formula is updated to include the new aggregation fields.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Total Transaction Amount and Total Quantity</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Group and Aggregate</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">
            <p>If Aggregate with Eligibility Criteria is selected, these changes are made to this node.</p>
            <ul>
              <li>New rows added for the aggregate fields with function Sum.</li>
              <li>New fields added for the group fields in the Selected Group Fields list.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Total of Additional Field</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Group and Aggregate</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">
            <p>If Aggregate with Eligibility Criteria isn’t selected, this node is created with the following:</p>
            <ul>
              <li>New rows added for the aggregate fields with function Sum.</li>
              <li>New fields added for the group fields in the Selected Group Fields list.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Append Additional Fields to Total Transaction Amount and Quantity</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Append</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New node added to append the fields I the Total Transaction Amount and Total Quantity
            node, and in the Total of Additional Field, depending on whether the Aggregate with
            Eligibility Criteria checkbox was selected or not.</td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e69 ">Upsert Total Transaction Amount and Total Quantity</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e72 ">Writeback</td>

          <td data-label="Modification" class="slds-cell-wrap" style="vertical-align:top;" headers="d40705e75 ">New rows added to display the mapping of the new group and aggregate fields.</td>

        </tr>
      </tbody>
    </table>

The Data Processing Engine Edits app modifies only the nodes that come by default in an Aggregate by Member with Aggregate Item Details template. If you clone the template, and create or edit the new definition, you must manually update the nodes to introduce grouping and aggregation logic.