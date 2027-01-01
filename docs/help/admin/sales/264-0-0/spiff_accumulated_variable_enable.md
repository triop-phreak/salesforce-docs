---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e25b67514565ca99921f8ba68f26914854db6d37ea4b9df0194bde2b59263fdf
title: Turn on an Accumulated Variable in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_accumulated_variable_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_accumulated_variable_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0311ac8c906bde36207cd3551d24002de8baa5cc1c527f3240b66eb67d89a77f
description: Analyze sales data and identify trends and patterns with accumulated variables.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Turn on an Accumulated Variable in Salesforce Spiff

Analyze sales data and identify trends and patterns with accumulated variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57669e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57669e77 ">To turn on an accumulated variable in Spiff Designer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57669e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Designer, under Plans, select the field where you want to see accumulated values on the corresponding datasheet.
2. In the right panel, turn on **Accumulated**.
3. Select the data filter that you want to accumulate.
4. Specify the sorting criteria.