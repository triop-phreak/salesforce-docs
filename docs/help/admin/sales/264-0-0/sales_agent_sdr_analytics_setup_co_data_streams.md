---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7da1dbf96651f522161d50de3ec9d81140b3392faf53d68dae262c103f0fd77
title: Create Data Streams for Custom Data Model Objects for Agentforce Engagement (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_analytics_setup_co_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_co_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bef544490d9cb5d107e541df43e86cba49e963a50549b34c16996aa2acf8454
description: These include the Action Cadence, Action Cadence Tracker, Action Cadence Step, and Action Cadence Step Tracker objects.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Create Data Streams for Custom Data Model Objects for Agentforce Engagement (Beta)

These include the Action Cadence, Action Cadence Tracker, Action Cadence Step, and Action Cadence Step Tracker objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement and <span>Data 360</span> add-ons.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11479e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11479e66 ">To create data model objects in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11479e66 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, choose **Data Cloud**.
2. In the Data Cloud app, click the **Data Streams** tab.
3. Click **New**.
4. In the Connected Sources section, click **Salesforce CRM** and then click **Next**.
5. In the Salesforce Object list, select Action Cadence, Action Cadence Tracker, Action Cadence Step, and Action Cadence Step Tracker. Click **Next**.
6. Select each object in the list and deselect all fields. Then select these specific fields for each object.
    
    - ActionCadence
        - Id
        - Type
    - ActionCadenceTracker
        - Action Cadence Id
        - Id
        - Completion Reason
        - Created By Id
        - Created Date
        - State
        - Completion Disposition
        - Target Id
    - ActionCadenceStep
        - Id
        - Template Id
    - ActionCadenceStepTracker
        - Action Cadence Id
        - Action Cadence Step
        - Step Title
        - Id
        - Action Cadence Tracker Id
        - Created Date
        - Scheduled Start DateTime
        - State
        - Target Id
7. Click **Next**.
8. On the next screen, choose the default data space. If you have set up your agent in a separate data space, choose that one. The objects you previously selected appear in the Object list.
9. Click **Deploy**. Data 360 creates a data stream for each object, which includes the fields you selected.