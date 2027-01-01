---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eff7a4e2291b3e74f5b10c625207ce5b7e89cc217303a78a7f2c3afc22cb04b
title: Request a Binary of Your App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_beta_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_beta_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fea5ab5e059ea396f3fac79430ac73ed93fda622c0ab922db91e2dbba0c4cc3
description: Google and Apple provide programs that give your organization the ability to thoroughly test your Android and iOS apps before publishing them.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Request a Binary of Your App

Google and Apple provide programs that give your organization the ability to thoroughly test your Android and iOS apps before publishing them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5424e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5424e75 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5424e75 ">Manage mySalesforce Apps</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note Mobile Publisher frequently checks to ensure that the Terms and Conditions are up to date in the stores. If the Terms and Conditions require acceptance, Mobile Publisher sends notifications. To avoid delays with your app going live, keep your Terms and Agreements up to date.

1. From Setup, in the Quick Find box, enter Mobile Publisher, and then select **Mobile Publisher**.
2. Click **Continue** next to the listing for the iOS app.
3. Click **Request Binary.**.
4. Click **Done**.
5. Repeat the same steps for the Android app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)
    
    Important For Android private distribution, the BETA status is misleading and not related to providing a beta app to testers. To make the app available for testing, the app status needs to be in LIVE status.

After Mobile Publisher creates the beta versions, we submit them to the App Store and Google Play for approval. This approval process is for the beta version only, and the app isn’t listed in the application stores.

When the beta is available for testing, Mobile Publisher notifies the admin and the designated beta testers. It can take time before Apple or Google approves the apps (Salesforce can’t give a realistic estimate on Apple or Google’s review timeline).