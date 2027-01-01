---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00014da932daaf17fefb72b6dac8732e51bf388a4c4da02d7772d1d6d8c1ea86
title: Manage External Client App Versions in Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_sapps_eca_manage_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_sapps_eca_manage_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c128af1a2cc7ca4edfdc3482bee808cfac6514c5c09412bb7d5ea85660ee6433
description: After you set up your external client app, you can see its settings in the External Client App Settings tab.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Manage External Client App Versions in Mobile Publisher

After you set up your external client app, you can see its settings in the External Client App Settings tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11532e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11532e72 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11532e72 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

1. Click **View** to see the ECA’s detail page and version history. The version history includes where the ECA is deployed.
2. After an ECA is deployed, you can’t edit it. Click **\+ New Version** to create and deploy a new version of the app. If a draft version already exists, this card will be replaced with a link to your draft.
3. Clicking **\+ New Version** takes you back to the ECA setup form, pre-filled with the details from your last version. The version number is automatically updated.
4. To view older versions, click **View more**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note You can only have one ECA version in an org.