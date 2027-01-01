---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d7aba6c840b13df8dfc2926329b20d77b4cde992776209a628da699b6f3c19a
title: Enable Advanced Authentication for a Mobile Publisher App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_apple_id_advanced_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_id_advanced_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83852f7ec0fee9ec92b03fe6b431b974ad05d1cd97961eaa5cd99b8a62966b3d
description: Advanced Authentication (browser-based authentication) allows authentication from an in-app browser instead of an in-app webview. Enable Advanced Authentication in Setup.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Advanced Authentication for a Mobile Publisher App

Advanced Authentication (browser-based authentication) allows authentication from an in-app browser instead of an in-app webview. Enable Advanced Authentication in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16532e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16532e59 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

Advanced Authentication is required in the following situations:

- Display reCAPTCHA on the login page
- Login with Google

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Salesforce strongly recommends testing this feature in Sandbox before enabling in Production. If this feature is enabled in Production, existing users could be impacted and experience different authentication behavior.

1. From Setup, enter Domain in the **Quick Find** search box, then select **My Domain**.
2. Go to **Authentication Configuration** and click **Edit**.
3. Select the configuration options for your org.
    
    ![Authentication configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_mydomain.png)
4. Click **Save**.