---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5628b31969357fccca446c569e482099fc87fc4446799285f09870224da26b26
title: Editions and Permissions for Record Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db99e6da88147935d5fb0007bc0d265b11a32a22a9563276698daed9397d5f07
description: Review the supported permissions and editions for Record Rollup Definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Editions and Permissions for Record Rollup Definitions

Review the supported permissions and editions for Record Rollup Definitions.

### Required Editions

## Record Rollup Definition Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

Salesforce admins, integration users, and other users need the Record Aggregation Access user permission to set up record rollup definitions and to view record rollup results. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1710e108">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1710e111">Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e108 ">Financial Services Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e111 "><a name="rollup_definitions_editions_permissions__ul_bxt_tk2_x2c"><!-- --></a>
              <ul id="rollup_definitions_editions_permissions__ul_bxt_tk2_x2c">
                <li>FSC Sales</li>

                <li>FSC Service</li>

                <li>FSC Foundations</li>

                <li>FSC Sales EUOZ</li>

                <li>FSC Service EUOZ</li>

                <li>Financial Services Cloud EUOZ</li>

                <li>Financial Services Cloud Extension</li>

                <li>FSC Comprehensive</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e108 ">Public Sector Solutions</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e111 ">Record Aggregation Access</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e108 ">Nonprofit</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e111 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

## On-Demand Record Rollup Permissions

Salesforce admins, integration users, and other users need the On-Demand Record Rollup user permission to configure on-demand record rollup for rollup definitions. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1710e197">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1710e200">Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e197 ">Financial Services Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e200 "><a name="rollup_definitions_editions_permissions__ul_xwk_hxk_x2c"><!-- --></a>
              <ul id="rollup_definitions_editions_permissions__ul_xwk_hxk_x2c">
                <li>FSC Sales</li>

                <li>FSC Service</li>

                <li>FSC Foundations</li>

                <li>FSC Sales EUOZ</li>

                <li>FSC Service EUOZ</li>

                <li>Financial Services Cloud EUOZ</li>

                <li>Financial Services Cloud Extension</li>

                <li>FSC Comprehensive</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Other Required Permissions

Salesforce admins need the Data Pipelines Base User permission set to create, activate, and sync record rollup definitions. You also need this permission set to create and run schedule-triggered flows.

Salesforce admins must also have the OmniStudio Admin permission set to customize the ShowRecordRollupResults component, which is a prebuilt FlexCard that shows record rollup results in a clear and organized format.

To view record rollup results on the rollup target object’s record details page, users need the OmniStudio User permission set.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. If you want to remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions, and is an alternative to cloning permission sets.