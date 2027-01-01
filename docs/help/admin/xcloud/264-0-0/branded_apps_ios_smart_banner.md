---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ce6106644f310483fe459aa307dfdda58baced931cc9dd973cb086a2fe95f7b
title: Add a Smart App Banner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_ios_smart_banner.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_smart_banner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25964ae9c5b1b885f9794f53e051c247187271b214df0079c61246dcc7108431
description: Create a smart app banner that shows your branded Experience Cloud app when users visit your Experience Cloud site in a mobile browser.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Add a Smart App Banner

Create a smart app banner that shows your branded Experience Cloud app when users visit your Experience Cloud site in a mobile browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2140e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2140e59 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2140e59 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2140e59 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2140e59 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

If your Experience Cloud app is already installed on a user’s device, tapping the smart banner opens the app. If the user doesn’t have your Experience Cloud app on the device, tapping the smart banner takes them to the App Store to download and install your app.

1. To add a smart app banner, select your Experience Cloud site in Setup and launch the Experience Builder.
2. When you’re in the Experience Builder, go to **Page Properties** | **Properties** | **Head Tags** | **Edit Head Tags**.
3. Add your metadata and click **Save**.
    
    Here’s an example of the smart app banner metadata from Apple.
    
    ![Metatag for smart banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_add_smart_banner.png)

#### See Also

- [Promoting Apps with Smart App Banners (Apple)](https://developer.apple.com/documentation/webkit/promoting_apps_with_smart_app_banners)