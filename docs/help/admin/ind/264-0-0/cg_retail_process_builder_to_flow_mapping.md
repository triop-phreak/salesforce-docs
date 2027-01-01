---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24bf684aa3342651b4946d2fc26ea6b3255c653fc05d9341a70272e830701079
title: Process Builder to Flow Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_process_builder_to_flow_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_process_builder_to_flow_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c7649f7b22971b1cd3935630e51e24875f309d7661d3351479f65d7a8c9c8c
description: Using the process builder to flow mapping, deprecate process builders and begin transitioning from process builders to flows.
products:
  - Consumer Goods
release: "264"
---
# Process Builder to Flow Mapping

Using the process builder to flow mapping, deprecate process builders and begin transitioning from process builders to flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The new flows created are called the “Overridable flows.” You can use them as a starting point for customization. Any changes made to the existing process builders must be applied manually to the Overridable flows.

Verify if the process builder is active and check for the corresponding flow. Deactivate the process builder, activate the flow equivalent, and test the behavior. Use the process builder to flow mapping to derive the flow equivalent of a process builder in Retail Execution:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95364e72">Process Builder/Flow Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95364e75">Flow Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">
              <ul>
                <li>Add automatically Customer to Job Definition List</li>

                <li>Create Job Definition Customer</li>

              </ul>
            </td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Add automatically Customer to Job Definition List Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Adjust External Id Account Extension</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Adjust External Id Account Extension Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Automatic Payment Generation</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Automatic Payment Generation Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Contract Payment Manager Definition</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Contract Payment Manager Definition Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Customer Contract Manager Definition</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Customer Contract Manager Definition Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Manager to Customer based on Substitution</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Manager to Customer based on Substitution Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Order Approval for Mobility</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Order Approval for Mobility Flow</td>

          </tr>
          <tr class="">
            <td data-label="Process Builder/Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e72 ">Populate Inventory Transaction Currency</td>

            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d95364e75 ">CGCloud : Populate Inventory Transaction Currency Flow</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Managed-Installed Flow that Admins can Override and Customize](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_overrides.htm&release=234&type=5&language=en_US)