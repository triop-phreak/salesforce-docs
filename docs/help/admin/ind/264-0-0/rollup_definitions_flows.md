---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8ab4893f105e4ed2e70b8d1732568abbaba9d5cf85f1b073b2ab830ae17e526
title: Periodically Run Record Rollup Definitions by Using Schedule-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28125cbaa0d438f392984d64f2d8ca0780b93567e5e69c5ad3d73e78fd9e3dd6
description: After you activate and sync record rollup definitions, to get the aggregated records, run the Data Processing Engine associated with active record rollup definitions. To ensure that any recent updates to the record rollup definitions are accounted for, create schedule-triggered flows so that active record rollup definitions are periodically run.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Periodically Run Record Rollup Definitions by Using Schedule-Triggered Flows

After you activate and sync record rollup definitions, to get the aggregated records, run the Data Processing Engine associated with active record rollup definitions. To ensure that any recent updates to the record rollup definitions are accounted for, create schedule-triggered flows so that active record rollup definitions are periodically run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1417e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1417e64 ">To create a schedule-triggered flow and run a record rollup definition:</td>


            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1417e64 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>


          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and click **Next**.
4. Select **Schedule-Triggered Flow**, and then click **Create**.
5. Set a schedule so that the Data Processing Engine associated with active record rollup definitions runs according to the specified schedule.
6. Drag and drop an action element and connect it to the flow.
7. In the Filter By section, select **Type**.
8. Select **Core Action**.
9. Search for and select the **Run Record Aggregation Batch Processing Definition** action.
10. Specify a label and API Name.
11. To ensure all the active record rollup definitions are run using this flow, specify any active record rollup definition ID as the execution reference ID. To get an active record rollup definition ID:
    1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
    2. Click any of the active record rollup definitions.
    3. Copy the rollupDefinitionId from the URL and enter it as the execution reference ID.
12. Click **Done**.