---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73427e97fb8334dab2a0a0e7a1e1aa5c23e9d605677e996ac955b8964729cd92
title: Update Benefit Assignments for Recertification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_update_benefit_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_update_benefit_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c35e0d46853005d60e2113d7d50b5124e07784848408c5ee3881ef052d65fe1
description: Update the recertification due date and the recertification status of benefit assignments based on the recertification timelines that you defined for the benefits. Clone and activate the Data Processing Engine definitions that Public Sector provides to update benefit assignments, and then create flows to run the definitions regularly.
products:
  - Public Sector
release: "264"
---
# Update Benefit Assignments for Recertification

Update the recertification due date and the recertification status of benefit assignments based on the recertification timelines that you defined for the benefits. Clone and activate the Data Processing Engine definitions that Public Sector provides to update benefit assignments, and then create flows to run the definitions regularly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66980e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">To clone and activate a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">To access the Benefit Management objects that the Data Processing Engine definition
              uses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">Program and Benefit Management Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">To create a business automation flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66980e60 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

Public Sector provides Data Processing Engine definition templates that you can clone and run to update the recertification status and recertification due date of benefit assignments.

Add Recertification Due Date to Benefit Assignments

Finds benefit assignments without a recertification due date. Calculates the recertification due date for each benefit assignment based on the benefit’s recertification frequency, and updates the recertification due date in the benefit assignment record.

Identify Benefit Assignments Pending Recertification

Finds benefit assignments for which constituents haven’t recertified. If constituents can recertify for a benefit assignment, sets the recertification status of the benefit assignment to Pending.

Identify Lapsed Benefit Assignments

Finds benefit assignments whose recertification status is Pending and whose recertification due date has passed. Updates the benefit assignments’ recertification status to Lapsed.

## Clone and Activate the Benefit Recertification Data Processing Engine Definitions

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Click **Add Recertification Due Date to Benefit Assignments**.
3. Click ![save-as or delete-menu, down-pointing-arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Save As**.
4. Enter a name for the new definition, and then click **Save**.
5. Activate the definition.
6. Repeat these steps for these Data Processing Engine definitions.
    - Identify Benefit Assignments Pending Recertification
    - Identify Lapsed Benefit Assignments

## Create a Flow to Regularly Run a Benefit Recertification Data Processing Engine Definition

Create a schedule-triggered flow that runs your cloned Data Processing Engine definition.

To run the Data Processing Engine definitions at the same time, create a common schedule-triggered flow with three Data Processing Engine actions. To run the Data Processing Engine definitions at different times, create a schedule-triggered flow for each Data Processing Engine definition.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select **Start From Scratch**, and then click **Next**.
4. Select **Schedule-Triggered Flow**, and then click **Create**.
5. In the Set a Schedule window, enter a start date, start time, and frequency, and then close the window.
6. Add the **Action** element to the canvas.
7. In the Action window, for Category, select **Data Processing Engine**, and then search for and select your Data Processing Engine definition.
8. Enter a Label and an API Name for the action, and then close the window.
9. Save and activate your flow.
    
    The definition runs on the schedule you set. Track its progress and status by using Monitor Workflow Services.