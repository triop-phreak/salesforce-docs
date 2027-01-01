---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebf237d08c6e133d70c0b2db16c9cadd9fe65e06074982055e09b4aec5d6ec1
title: Permission Sets for IT Fulfillers and Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edf19b6e253557b9b3501b64788bd733198fc57b620d8d17ef91a897e8928f55
description: Review the required permissions for your employees and IT teams to use IT Service.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Permission Sets for IT Fulfillers and Employees

Review the required permissions for your employees and IT teams to use IT Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86327e72">User Role</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86327e75">Required Permission Sets</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86327e78">Additional Role-Specific Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e72 ">Org Admin</td>

          <td data-label="Required Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e75 ">
            <ul>
              <li>Access Agent Default Admin</li>

              <li>Prompt Template Manager</li>

              <li>Data Cloud Admin</li>

            </ul>
          </td>

          <td data-label="Additional Role-Specific Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e78 ">None</td>

        </tr>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e72 ">Fulfiller or Manager (Incident, Major Incident, Problem, Change, Configuration
            Item)</td>

          <td data-label="Required Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e75 ">
            <ul>
              <li>Access Agentforce Default Agent</li>

              <li>Prompt Template User</li>

              <li>Data Cloud User</li>

              <li>IT Service Configuration Item Owner</li>

              <li>IT Service Configuration Item Reader</li>

              <li>IT Service Configuration Item Type Manager</li>

              <li>IT Service Configuration Item Type Reader</li>

            </ul>
          </td>

          <td data-label="Additional Role-Specific Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e78 ">
            <p>One of these permission is added, based on the user's specific job: </p>
            <ul>
              <li>Incident Fulfiller</li>

              <li>Incident Manager</li>

              <li>Major Incident Manager</li>

              <li>Problem Fulfiller</li>

              <li>Problem Manager</li>

              <li>Change Fulfiller</li>

              <li>Change Manager</li>

              <li>CMDB Manager</li>

              <li>CI Owners</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e72 ">Employee or Requester</td>

          <td data-label="Required Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e75 ">
            <ul>
              <li>Prompt Template User</li>

              <li>Data Cloud User</li>

              <li>Unified Catalog Community User</li>

              <li>Admin Created Custom Permset</li>

            </ul>
          </td>

          <td data-label="Additional Role-Specific Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d86327e78 ">None</td>

        </tr>
      </tbody>
    </table>