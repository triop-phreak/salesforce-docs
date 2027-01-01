---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63d7834905c3b22eb29a3ae1de6ebe0b6a73f03a71a6a2c2f141a668780c92b3
title: Create a Support Case to Use Advanced Authentication for a Mobile Publisher App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_apple_id_create_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_id_create_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f23d5f5f0ce673bb4a07faf95780ca13e7b62dc3e52c2c48a7ba9f0c9d9b346
description: After you’ve tested your Mobile Publisher app’s SSO configuration with Apple ID, create a case for Salesforce support to enable the Apple ID sign-in feature.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Support Case to Use Advanced Authentication for a Mobile Publisher App

After you’ve tested your Mobile Publisher app’s SSO configuration with Apple ID, create a case for Salesforce support to enable the Apple ID sign-in feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12400e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12400e53 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Advanced Authentication (browser-based authentication) allows authentication to happen in an in-app browser (in contrast with in-app webview). Advanced Authentication is required to display reCAPTCHA on the login page and to log in with Google.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note Salesforce strongly recommends testing this feature in Sandbox before enabling in Production. If this feature is enabled in Production, existing users could be impacted and experience different authentication behavior.
2. Navigate to the [Create a Case](https://help.salesforce.com/s/case-selection) page.
3. Select **Product or Technical Support**.
4. In the **Product** field, select **Community/Experience**.
5. In the **Topic** field, enter the search string "mobile". Then, select **Mobile apps**.
6. In the **Org ID or MID** field, enter your Org ID.

Our Salesforce support team loves helping our customers! However, they’re only equipped to assist with enabling the Apple ID sign-in feature. For general assistance with setting up an Apple ID, contact your organization's App Store Connect expert.