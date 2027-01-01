---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139a3737d9bb6590f7c607464fbfb8ec9706478705509bcff1a5ba7f93bdbcdf
title: Add the Installed Record Rollup Definitions to the Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_installed_definitions_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_installed_definitions_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b490452eb7e953bf6c05503e340761b26c700ddae2ee61383612d636b6108a
description: Add the installed record rollup definitions to a schedule-triggered flow. The Data Processing Engine uses with active record rollup definitions to get the aggregated records. To ensure that any recent updates are accounted for, add the installed record rollup definitions to the schedule-triggered flows and run the active record rollup definitions periodically.
products:
  - Financial Services
release: "264"
---
# Add the Installed Record Rollup Definitions to the Data Processing Engine

Add the installed record rollup definitions to a schedule-triggered flow. The Data Processing Engine uses with active record rollup definitions to get the aggregated records. To ensure that any recent updates are accounted for, add the installed record rollup definitions to the schedule-triggered flows and run the active record rollup definitions periodically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d289783e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289783e72 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289783e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289783e72 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289783e72 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

Make sure these rollup definitions are installed: Financial holdings for members of a household, Financial accounts for members of a household, Assets and liabilities for members of a household, and Members of a household.

1. From Setup, in the Quick Find box, enter Flows, select **Flows** and then click **New**.
2. In the New Flow window, select **Schedule-Triggered Flow**, and click **Create**.
3. In the Start element, click **Set Schedule**.
4. In the Set a Schedule window, enter a start date, start time, and frequency , , and then close the Set a Schedule window.
5. Add the Action element to the canvas.
6. In the Category section, select **All**.
7. For Action, select **Run Record Aggregation Batch Processing Definition**.
    1. Enter an API name and a label for the Action element.
    2. (Optional) Enter a description.
8. For Execution Reference ID, enter the ID of the Data Processing Engine definition that you generated. Alternatively, enter the ID of the Record Aggregation Definition component that you deployed.
9. Click **Done** and **Save**.
10. Enter a name for the flow and click **Activate**. The definition runs based on the schedule you set. After the definition runs, track its progress and status by using Monitor Workflow Services.

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)