---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a6e47c1d966d6b6a45ec2c5cf047aeb7bdf9a0bfea3ab7aefb9311879b9b14
title: Customization of the Landing Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_landing_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_landing_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d356d90f8c066957dd061b48bb6b09cd71f4dc4409654d51262273850ebc68
description: The Landing Page is the Mobile Offline home page for the Salesforce Mobile App. When a user logs into the Salesforce Mobile App offline experience, the landing page is the first thing they see. This page is intended to give access to the users most important records and allow them to quickly and easily take relevant actions.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Customization of the Landing Page

The Landing Page is the Mobile Offline home page for the Salesforce Mobile App. When a user logs into the Salesforce Mobile App offline experience, the landing page is the first thing they see. This page is intended to give access to the users most important records and allow them to quickly and easily take relevant actions.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1616e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1616e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1616e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

As the cockpit for users to manage their day to day records and activities, the homepage provides global lightning quick actions, customizable generic lists, timed list cards, and more.

![Landing page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_example.png)

This home page can be customized to meet user needs, using both standard and custom objects, as well as Lightning global quick actions.

The landing page can be configured in two ways; as a static resource file in JSON format or by using a simple builder (beta).

- **[Customize with Code](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_landing_page_procode.htm&release=264.0.0&type=5)**  
    The landing page can be configured as a static resource file in JSON format. Edit the provided default JSON file and then upload it as a static resource to Salesforce.
- **[Customize with the Mobile Builder](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder.htm&release=264.0.0&type=5)**  
    The landing page can be customized without writing a line of code or editing a single file using the Mobile Builder for Salesforce Mobile App.