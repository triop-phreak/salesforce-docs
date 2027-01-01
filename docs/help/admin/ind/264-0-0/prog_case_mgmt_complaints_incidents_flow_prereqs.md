---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6b18625098c1040ac7a7d138c55c9b16e3d3d341e61a61bcad01637d3ed61d
title: Complaint Intake Guided Flow Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_flow_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afa2b67d9e554f73b5cdc33165b56daa3f75797e5a703c2ac47c964a1be8295d
description: Complete the tasks required to prepare your org for the complaint intake guided flows.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Complaint Intake Guided Flow Prerequisites

Complete the tasks required to prepare your org for the complaint intake guided flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15785e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15785e64 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15785e64 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15785e64 ">To enable Standard Omnistudio Runtime and to edit picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15785e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Turn on Discovery Framework

The complaint intake flow uses Discovery Framework, a data model for efficiently collecting and managing Omniscript form data. Turn on Discovery Framework so that you can use the complaint intake flow.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework, select **General Settings**.
2. Turn on Discovery Framework.

## Enable Standard Omnistudio Runtime

The complaint intake flow uses Omnistudio components. To enable standard Omnistudio runtime so that you can create a complaint intake flow, turn off the Omnistudio managed package runtime.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select it.
2. Turn off Managed Package Runtime.

## Create Complaint Intake Case Participant Roles and Statuses

When a case manager creates a case for a complaint, they add case participants. Each participant has a role and a status. Salesforce provides some default values for the Role and Status picklists. Verify what’s included in your org, and create other values as needed for complaint intake.

1. From Setup, in Object Manager, select **Case Participant**.
2. Click **Fields & Relationships**, and then click **Role**.
3. Create Role picklist values for complaint intake. For example:
    - Reporter, Participant, and Observer
    - Parent, Guardian, Minor, Family Member, and Legal Representative
    - Student, Faculty Member, and Staff
    - Victim, Perpetrator, Witness, Defense Attorney, Prosecutor, and Judge
    - Child, Primary Caregiver, Reporter, and Foster Care Provider
4. Save your work.
5. Select **Status**.
6. Confirm or create Status picklist values for complaint intake: Submitted, In Review, and Resolved.
7. Save your work.