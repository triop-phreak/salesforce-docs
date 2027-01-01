---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39900986193edcf18fb2757c1e4e15eac5612c1116d0e3b15882d9df7ae7c055
title: Conceal Your App’s Snapshot While in a Device’s Background
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_conceal_app_snapshot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_conceal_app_snapshot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d73b90de7f851118139b43e82583b1b62d384cd6be8a5a8385bc111dcdf90fb
description: Use Snapshot Prevention to conceal your Mobile Publisher for Experience Cloud app’s information behind a splash screen when in the background.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Conceal Your App’s Snapshot While in a Device’s Background

Use Snapshot Prevention to conceal your Mobile Publisher for Experience Cloud app’s information behind a splash screen when in the background.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3702e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3702e44 ">To modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3702e44 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

When an app user switches between apps on their device without quitting apps entirely, a snapshot of each app is visible when the user pulls up all apps running in the background.

To enable Snapshot Prevention for your Mobile Publisher for Experience Cloud app and hide your app’s sensitive information, follow these steps.

1. From Setup, in the Quick Find box, enter Mobile Publisher, and then select **Mobile Publisher**.
2. Open your app’s project, and scroll to the Security section.
3. Select **Snapshot Prevention**.
4. Submit your change.

After you enable Snapshot Prevention, your app’s information is hidden behind a blank screen (Android) or a splash screen (iOS) when in the background of a device.

 
| Android | iOS |
| --- | --- |
| ![The app snapshot concealed behind a blank screen on an Android device](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_exp_conceal_snapshot_android.png) | ![The app snapshot concealed behind a splash screen on an iOS device](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_exp_conceal_snapshot.png) |