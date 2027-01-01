---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa31b8e4776eac1de14e519fcf30ffb82f0a3565a939fcff80ed87fca4d565b8
title: Periodically Run Data Processing Engine Definitions to Aggregate Financial Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_use_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_use_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840e1880f53bcf215da22945af9a0db5144b1ec811edd07f93b33e46fd94dfe5
description: To make sure that all recent record updates to Financial Services Cloud standard objects are accounted for, create schedule-triggered flows so that Data Processing Engine definitions are periodically run and you can view the latest updated summary rollup results.
products:
  - Financial Services
release: "264"
---
# Periodically Run Data Processing Engine Definitions to Aggregate Financial Information

To make sure that all recent record updates to Financial Services Cloud standard objects are accounted for, create schedule-triggered flows so that Data Processing Engine definitions are periodically run and you can view the latest updated summary rollup results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252781e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252781e72 ">To create a schedule-triggered flow and run a summary rollup definition: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252781e72 ">
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and click **Next**.
4. Select **Schedule-Triggered Flow**, and then click **Create**.
5. Set a schedule so that the Data Processing Engine definition that you plan to link with the flow runs according to the specified schedule.
6. Drag an action element of your choice and connect it to the flow.
7. In the Filter By section, select **Type**.
8. Select **Data Processing Engine**.
9. Search for and select any of the Data Processing Engine definitions of Financial Summary Rollup process type that you cloned and customized.
10. Specify a label and API Name.
11. Click **Done**.
12. Repeat these steps to create multiple flows to run multiple Data Processing Engine definitions.