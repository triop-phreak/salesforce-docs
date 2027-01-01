---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7d67284be34b07964b9b8626731904f66d2ee27a2625be62d302025b05ccf0
title: Install the Health Engagement Analytics Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_set_up_analytics_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_analytics_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 085ab2e39341a7a7fe12843b5bb8681df736af904d0d8697db1ab3629d01aa29
description: Install the Health Engagement Analytics application so your users can measure care gap campaign success as soon as outreach runs. After you select a data space and install the app, they get a pre-built dashboard with closure rate, time to close, manual intervention, and touches per closure, with no extra analytics setup.
products:
  - Health
release: "264"
---
# Install the Health Engagement Analytics Application

Install the Health Engagement Analytics application so your users can measure care gap campaign success as soon as outreach runs. After you select a data space and install the app, they get a pre-built dashboard with closure rate, time to close, manual intervention, and touches per closure, with no extra analytics setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, Data Cloud, and Tableau Next add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20735e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20735e66 ">To install the analytics application:</td>


            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20735e66 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Action Plans permission set
              </p>
              <p>AND</p>
              <p>Data Cloud Architect </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Complete **Set Up Prerequisites** and **Set Up Marketing Cloud** on the **Patient and Member Outreach (New Look)** page. The data space you select is the Data 360 data space that holds care gap and campaign data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

This application shows campaign outcomes. Install it after care gap outreach is running so the dashboard has data to measure.

1. Install the Health Engagement Analytics application.
    1. From the App Launcher, find and select **Health Engagement**.
    2. Click the **Patient and Member Outreach (New Look)** tab, and then click **Initial Setup & Prerequisites**.
    3. For **Install Health Engagement Analytics Application**, select a data space, and then click **Install**.
2. Review the installed app.
    1. Click **Review App Hub**.
    2. Confirm that Health Engagement Analytics is installed and that **Care Gap Closure Analytics** is available.

To let your users view campaign outcomes, assign them access to Health Engagement and the analytics application. See View Care Gap Closure Analytics.