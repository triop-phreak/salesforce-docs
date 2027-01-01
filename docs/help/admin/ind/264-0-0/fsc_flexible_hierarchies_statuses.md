---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fe249f62188b709e12afc50cec0119c363c705260c18583e0d49233aa143c31
title: Flexible Hierarchy Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57a658a1bf64b35c257e2ec324b1f1b84c13572f138824356b9e9a618d1579e6
description: Hierarchy statuses indicate whether a structure is ready for consumption. These states control data visibility and ensure structural integrity.
products:
  - Financial Services
release: "264"
---
# Flexible Hierarchy Statuses

Hierarchy statuses indicate whether a structure is ready for consumption. These states control data visibility and ensure structural integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Hierarchy Status: Trigger Conditions and Transition States

Review the trigger conditions that cause a hierarchy to enter a specific state and the possible transition states.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.685039370078737%">
          <col style="width:50.59055118110236%">
          <col style="width:29.724409448818896%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252367e71">Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252367e74">Trigger Conditions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252367e77">Transition States</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e71 ">Draft</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e74 ">
              <p>A hierarchy's status is set to Draft:</p>
              <ul>
                <li>When a hierarchy is imported by using standard sObject APIs or Apex</li>

                <li>When a Hierarchy Admin edits a root record object or root record</li>

                <li>When a Hierarchy Admin manually sets the status to Draft</li>

                <li>When you restore a hierarchy record</li>

              </ul>
            </td>

            <td data-label="Transition States" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e77 ">Draft to Valid</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e71 ">In Validation</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e74 ">A hierarchy's status is set to In Validation, when a Hierarchy Admin validates
              a hierarchy. </td>

            <td data-label="Transition States" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e77 ">
              <ul>
                <li>In Validation to Valid</li>

                <li>In Validation to Invalid</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e71 ">Valid</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e74 ">A hierarchy's status is set to Valid, when a hierarchy validation is
              successful.</td>

            <td data-label="Transition States" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e77 ">Valid to Draft</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e71 ">Invalid</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e74 ">A hierarchy's status is set to Invalid, when a hierarchy validation
              fails.</td>

            <td data-label="Transition States" class="slds-cell-wrap" style="vertical-align:top;" headers="d252367e77 ">Invalid to Draft</td>

          </tr>
        </tbody>
      </table>

## Hierarchy Status: End-User Visibility and Data Operations

This table summarizes how each status affects visibility, and data operations.

   
| Status | End User Visibility | Admin Operations on Flexible Hierarchy Node Records | Admin Operations on Flexible Hierarchy Node Relation Records |
| --- | --- | --- | --- |
| Draft | Users can't view hierarchies | You can insert, update, delete, or restore records. | You can insert, update, delete, or restore records. |
| In Validation | Users can't view hierarchies | You can't insert, delete, or restore records. However, you can update records except the reference records. | You can't insert, delete, or restore records. However, you can update records except a node's predecessor or successor records. |
| Valid | Users can view hierarchies | You can insert, update, delete, or restore records. | You can insert, update, delete, or restore records. |
| Invalid | Users can't view hierarchies | You can insert, update, delete, or restore records. | You can insert, update, delete, or restore records. |