---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47ff24f66b92f31868158312f4b2833c3e3730ea7849d2e55d5a31c8406b87b3
title: Create Flows to Trigger Invocable Actions to Copy Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync_create_flows_to_process_hcp_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_flows_to_process_hcp_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f9d4a12a919733deb1463a1dc28c2618eab853750fd2240ebf456e716ff47f0
description: Create Salesforce Flows that are used by batch jobs to trigger invocable actions that create a copy of healthcare provider (HCP) address records from the affiliated healthcare organization (HCOs).
products:
  - Life Sciences
release: "264"
---
# Create Flows to Trigger Invocable Actions to Copy Addresses

Create Salesforce Flows that are used by batch jobs to trigger invocable actions that create a copy of healthcare provider (HCP) address records from the affiliated healthcare organization (HCOs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202612e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202612e68 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202612e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Create a Flow to Copy HCP Contact Point Addresses

Create the flow to trigger the Process Contact Point Address invocable action.

1. From Setup, enter Flows in the Quick Find box, select **Flows**, and then select **New Flow**.
2. In the New Flow window, select **Autolaunched Flow (No Trigger).**
3. Create variables for input values.
    1. From the toolbox, select **Manager** and then select **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter cpaRecordId.
    4. For Data Type, select **Text**.
    5. For Description, enter The ID of the contact point address that was passed into the flow.
    6. Select **Available for input**.
    7. Click **Done**.
4. Create an action element that calls the invocable action and uses the cpaRecordId variable.
    1. For Category, select **Ls Commercial**.
    2. Select the Process Contact Point Address Records invocable action.
    3. For Label, enter Process Contact Point Address Records.
        
        The API name is automatically populated.
    4. Set cpaRecordId as an input value.
    5. Click **Done**.
5. Save and activate the flow.

## Create a Flow to Copy Provider Affiliation Addresses

Create the flow to trigger the Process Affiliation Address invocable action.

1. From Setup, enter Flows in the Quick Find box, select **Flows**, and then select **New Flow**.
2. In the New Flow window, select **Autolaunched Flow (No Trigger).**
3. Create variables for input values.
    1. From the toolbox, select **Manager** and then select **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter affiliationRecordId.
    4. For Data Type, select **Text**.
    5. For Description, enter the ID of the provider affiliation that was passed into the flow.
    6. Select **Available for input**.
    7. Click **Done**.
4. Create an action element that calls the invocable action and uses the affiliationRecordId variable.
    1. For Category, select **Ls Commercial**.
    2. Select the Process Provider Affiliation Address Records invocable action.
    3. For Label, enter Process Affiliation Address Records.
        
        The API name is automatically populated.
    4. Set affiliationRecordId as an input value.
    5. Click **Done**.
5. Save and activate the flow.