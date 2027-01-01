---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3266e0db3ce4a1b5fbf72d2be0c682801ceb105a2b2727c87b2aed0455d1e6c
title: How to Check Your Experience Cloud Site URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_cloud_slash.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_cloud_slash.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 850faaddb1d8f851f65b9f2d4018fb6a4f8e58b70ed1e17c7c8bb97dd4ead856
description: It’s important to know if your Experience Cloud Site URL contains /s at the end the URL. The Mobile Publisher team can build a better app for your org with this information.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# How to Check Your Experience Cloud Site URL

It’s important to know if your Experience Cloud Site URL contains `/s` at the end the URL. The Mobile Publisher team can build a better app for your org with this information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26262e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26262e63 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26262e63 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26262e63 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26262e63 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. Log in to your Salesforce org.
2. From Setup, enter All Sites in the Quick Find box, then select **All Sites**.
3. Find the Experience Cloud site you’re interested in, and select **Builder**.
4. Click **Settings**.
5. On the General tab, go to the **Published Status** section to see if your Experience Cloud site URL ends in `/s`.
    
    ![Check Experience Cloud site URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_url_s.png)