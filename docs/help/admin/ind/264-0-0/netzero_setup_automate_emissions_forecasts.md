---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2ab41eb63eb28ccd740b840a36f67054705b5bb81268df419404efc7a275624
title: Automate Emissions Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_automate_emissions_forecasts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_emissions_forecasts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f169aaf4d8092a3c061daf091e4d0aae8a8c8843a9ebc55c84df9779a76aa848
description: Orchestrate a flow by using Flow Builder to automate calculation of emissions forecasts. Use flows to run the Calculate Emissions Forecasts data processing engine job to retrieve the actual emissions from annual emissions inventory and the target emissions from annual emissions reduction target for emissions activities, and calculate the emissions forecasts. Schedule the flow according to your requirements.
products:
  - Net Zero
release: "264"
---
# Automate Emissions Forecasts

Orchestrate a flow by using Flow Builder to automate calculation of emissions forecasts. Use flows to run the Calculate Emissions Forecasts data processing engine job to retrieve the actual emissions from annual emissions inventory and the target emissions from annual emissions reduction target for emissions activities, and calculate the emissions forecasts. Schedule the flow according to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2188e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2188e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2188e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2188e72 ">
              <p>To run a flow in Flow Builder:</p>
              <p>To run a flow from the flow detail page:</p>
              <p style="margin-bottom:0;">To
                open, edit, or create a flow test in Flow Builder:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2188e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Create a flow.
    1. From Setup, in the Quick Find box, enter Flows.
    2. In Process Automation, select **Flows**.
    3. Click **New Flow**.
    4. Select **Autolaunched Flow (No Trigger)**, and then click **Create**.
2. Click the plus icon and then select **Action**.
3. Filter by category and select **Data Processing Engine**.
4. Enter the data processing engine job name as the action.
5. Enter a label and API name for the action.
6. If necessary, enter the input values for the data processing engine job.
7. Click **Done**.
8. Save your changes.
9. Click **Activate**.
10. To verify the flow, click **Run**.

To trigger business processes in real time, create flows or processes that run whenever a record is created or updated. For more information about managing flows, see [Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).