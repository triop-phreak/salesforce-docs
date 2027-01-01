---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5f80a5745916b85f1c257d8a24798e71951cc2603b82e694f4a9c3a8420fbe
title: Create a Real-Time Data Action in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_real_time_data_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_real_time_data_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525fb32108156a8aa7027b2bb5b737570438bff51a6fc9a664423976ad1e34ec
description: Create a real-time data action to send an alert or an event and get responses in real time. Use ‌a real-time data action to focus on real-time events and insights at different levels, such as the channel, product, account, service, or individual level.
products:
  - Data 360
release: "264"
---
# Create a Real-Time Data Action in Data 360

Create a real-time data action to send an alert or an event and get responses in real time. Use ‌a real-time data action to focus on real-time events and insights at different levels, such as the channel, product, account, service, or individual level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33808e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33808e71 ">To create a real-time data action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33808e71 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33808e71 ">To view, save, and activate an automation event-triggered flow with a custom real-time
              data graph event as the trigger:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33808e71 ">
              <p>Data Cloud Architect</p>
              <p>OR</p>
              <p>All of these permissions: </p>
              <ul>
                <li>Manage Flow</li>

                <li>View Setup</li>

                <li>View All Data</li>

                <li>Data Cloud User</li>

                <li>Create, read, update, delete, and View All on Data Action Targets, Data Action Target
                  Definitions, Data Actions, Data Action Definitions, Data Action Target Relations </li>

                <li>Read on Data Model Object, Data Model Field, and Calculated Insights Object</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, on the Data Actions tab, click **New**.
2. Choose Real-Time Data Action, and click **Next**. You're redirected to the Flows page.
3. Create an automation event-triggered flow with the event **Custom Real-Time Data Graph Event**. See [Create an Automation Event-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&language=en_US).
    
    Automation Event-Triggered Flow is available only with Salesforce Foundations enabled. Contact your account executive for more information.