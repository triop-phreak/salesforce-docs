---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d3d44a9c9301edb2b6e29aec2ef8f4ee722f87a9169a89282011c7f7de66e8f
title: Program Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93203771e72fdf706b95ca78c565ae6bd2cd23734a11b6ea0a2c17a00f003e6a
description: To prepare your org for Program Management, complete these tasks.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Program Management Prerequisites

To prepare your org for Program Management, complete these tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15340e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15340e61 ">To turn on program management or program cohorts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15340e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15340e61 ">To grant participants access to a Participant Portal site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15340e61 ">Program and Case Management for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Program and Benefit Management Settings, and select it.
2. Under Program and Benefit Management, enable these settings:
    
    - Create and manage your programs, benefits, and goals.
    - Create and manage program cohorts.
3. If you're migrating a large amount of data into Program Management, turn on **Allow benefit assignments with inactive program enrollments**.
    
    Program Management won't require programs to be active to create benefit assignments for them, which reduces friction during large data migrations.