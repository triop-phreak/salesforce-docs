---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bacd9318cc65e746e0c83921f933d489b168c37a76f108351fd631b5abe073ed
title: Configure Your App's Orientation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_ipad.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_ipad.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42146c6512952f308ce3b7304df72bf7eadcb49e1ac6a0ac3e5e1ae18d317ac8
description: Choose which orientations to support in your Mobile Publisher for Experience Cloud app. You can also opt in to support users who want to experience your branded Experience Cloud app on an iPad.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Configure Your App's Orientation

Choose which orientations to support in your Mobile Publisher for Experience Cloud app. You can also opt in to support users who want to experience your branded Experience Cloud app on an iPad.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16301e88">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e88 ">To create and modify a Mobile Publisher project:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e88 ">Manage mySalesforce Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e88 ">To create and modify a site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e88 ">Create and Set Up Experiences</td>

        </tr>
      </tbody>
    </table>

Mobile Publisher for Experience Cloud supports both portrait and landscape modes for iPhone, Android phone, and Android tablet devices. Portrait mode only is selected by default, but you can choose to support both landscape and portrait orientations in Mobile Publisher setup.

![Screenshot of Mobile Publisher setup, showing orientation pickers for phone form factors and opt-in toggle for iPad support](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/mobile_publisher_configure_orientation.png)

You can choose to opt in to iPad support for your branded Experience Cloud app in Mobile Publisher.

Mobile Publisher supports these orientation modes for iPad:

- Portrait only
- Landscape only
- Landscape and Portrait

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note If you decide to opt in to iPad support, you must support iPad devices for the current version or any future versions of your branded Experience Cloud app. You can’t opt out of support for iPad after you’ve opted in.

It’s important to keep in mind that components that work in one orientation mode might not work with another orientation mode. For example, if your component works in Portrait mode, it might not work as expected in Landscape mode.

Use the Publisher Playground app to test and confirm that your components work in your preferred orientation mode before you decide to opt in to support iPad.

#### See Also

- [Preview Your Mobile Experience Cloud Site with Publisher Playground (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground.htm&release=264.0.0&type=5 "The Publisher Playground app is a non-branded version of the Mobile Publisher for Experience Cloud app. This app lets you quickly preview and evaluate the in-app experience of your Experience Cloud sites before you purchase any Mobile Publisher licenses.")