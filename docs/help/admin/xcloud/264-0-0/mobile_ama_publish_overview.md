---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c90b2fcde6f3e715004d23a6a45121351f2ea9f71321f7bf74bb4d4f7bbd3e4f
title: Publish Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_publish_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_publish_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebee67236c4a80aed3eb3b615284c224e9f655d6f4b6d80f2595b6964163f165
description: Use the Publish tab to prepare and submit an iOS app, Android app, or both.
release: "264"
---
# Publish Overview

Use the Publish tab to prepare and submit an iOS app, Android app, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions. Access to the Publish tab requires additional add-on licenses (MySalesforce for Experience Cloud and MySalesforce1).</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2273e72">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2273e72 ">To publish a mobile app: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2273e72 ">Manage mySalesforce Apps</td>

        </tr>
      </tbody>
    </table>

Publishing follows this sequence:

1. Set up the iOS app, Android app, or both.
2. Configure and deploy the External Client App.
3. Request the app binary.

The flow builds on Mobile Publisher, and some steps reuse its setup process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_ama-264-0-0-production-enus/6eacca93-0343-4562-bea0-8764f7f0ffdf/images/icon_note.png)

Note Store approval typically takes one to two weeks, depending on the store.

- **[Set Up Your iOS App](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_set_up_ios_app.htm&release=264.0.0&type=5)**  
    Provide the Apple account details and app icon required for binary distribution.
- **[Set Up Your Android App](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_set_up_android_app.htm&release=264.0.0&type=5)**  
    Provide the Google Play account details and app icon required for binary distribution.
- **[Configure and Deploy the External Client App](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_configure_deploy_eca.htm&release=264.0.0&type=5)**  
    Review generated app details, configure policies, and deploy the External Client App.
- **[Request Your App Binary](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_request_app_binary.htm&release=264.0.0&type=5)**  
    Request a binary build for iOS, Android, or both.