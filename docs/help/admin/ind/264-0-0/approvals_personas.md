---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48b1cbc2fc35dc33336316e3c49dd0ada7a6d4347fa5f9eaa94ff40515c309ce
title: Advanced Approvals Personas and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735959c9e439c6f23534051b633ae0d679cee6731c00bf6b20b75d56142e5aa4
description: Explore the different types of users who work with Advanced Approvals and the permissions they need.
products:
  - Revenue Cloud
release: "264"
---
# Advanced Approvals Personas and Permissions

Explore the different types of users who work with Advanced Approvals and the permissions they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

To begin, create users for Advanced Approvals. Each user must be assigned a profile, which defines their default settings. Grant specific access by assigning the appropriate permissions. A user can have many permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195818e75">approvals Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195818e78">What Personas CAN do</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195818e81">permission name</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="approvals Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e75 ">Approval Designer</td>

          <td data-label="What Personas CAN do" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e78 ">Design and activate approval workflows.</td>

          <td data-label="permission name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e81 ">
            <ul>
              <li>Manage Flow</li>

              <li>Approval Designer</li>

              <li>Read on Approval Submission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="approvals Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e75 ">Approval Submitter</td>

          <td data-label="What Personas CAN do" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e78 ">Initiate submissions and submit or recall them for approval.</td>

          <td data-label="permission name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e81 ">
            <ul>
              <li>Run Flows</li>

              <li>Read on Approval Submission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="approvals Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e75 ">Approval Reviewer</td>

          <td data-label="What Personas CAN do" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e78 ">Receive notifications and review approval work items. A reviewer can be a user,
            group, or queue.</td>

          <td data-label="permission name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e81 ">
            <ul>
              <li>Run Flows</li>

              <li>Read on Approval Submission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="approvals Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e75 ">Approval Delegate</td>

          <td data-label="What Personas CAN do" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e78 ">Review and act on approval work items on behalf of the original reviewer during
            an active delegation period. Delegates receive email notifications for assigned work
            items.</td>

          <td data-label="permission name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e81 ">
            <ul>
              <li>Run Flows</li>

              <li>Read on Approval Submission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="approvals Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e75 ">Approval Administrator</td>

          <td data-label="What Personas CAN do" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e78 ">Manage organization-wide settings and modify, recall, or cancel submissions and
            review or override any work item. An approval admin also has access to work item
            conditions and criteria.</td>

          <td data-label="permission name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195818e81 ">
            <ul>
              <li>Run Flows</li>

              <li>Approval Admin</li>

              <li>Read on Approval Submission</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>