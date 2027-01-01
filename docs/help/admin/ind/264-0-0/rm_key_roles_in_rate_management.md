---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16c9f384a21fa0dbb77c89a585c5fa4ea6f4f96d455f7f5171ff2539fdd7ba6f
title: Key Roles in Rate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_key_roles_in_rate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_key_roles_in_rate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dee0605986f1ae3f4d91754df45161b3af487a6d169e87abe0f97f374b316a87
description: Multiple users who work in various capacities within an organization can use and manage a usage resource’s rates.
products:
  - Revenue Cloud
release: "264"
---
# Key Roles in Rate Management

Multiple users who work in various capacities within an organization can use and manage a usage resource’s rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242773e73">Role</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242773e76">What They Can Do</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e73 ">Rate Management Admin</td>

          <td data-label="What They Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e76 ">
            <ul>
              <li>Turn on Rate Management</li>

              <li>Create and manage all Rate Management objects and features.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e73 ">Rate Management Manager</td>

          <td data-label="What They Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e76 "><a name="rm_key_roles_in_rate_management__ul_kvl_bwf_jcc"><!-- --></a>
            <ul id="rm_key_roles_in_rate_management__ul_kvl_bwf_jcc">
              <li>Access the Rate Management app </li>

              <li>Create, read, update, and delete access to the records created on Rate Management, such
                as rate card and rate card entries.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e73 ">Rate Management Design Time User</td>

          <td data-label="What They Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e76 ">Access the rating procedure feature and all rating elements.</td>

        </tr>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e73 ">Rate Management Run Time User</td>

          <td data-label="What They Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d242773e76 ">Read rate management data and can call Rate Management APIs.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The System Admin can create and manage Rate Management batch features and assign permissions to control access to these features.