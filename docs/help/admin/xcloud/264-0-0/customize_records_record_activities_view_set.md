---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8189f86295cbc5ab44c25c321df7abe05ad8472c351193d3a87aa396cf754cfb
title: Set the Default Activities View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_records_record_activities_view_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_records_record_activities_view_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8a8ca39fc79707f38af8f3e93c16c1e9611c689a34015199f14c27b2b1fa520
description: You can set the default view for how users work with activities. Users can change their view preference in their personal settings.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set the Default Activities View

You can set the default view for how users work with activities. Users can change their view preference in their personal settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29961e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29961e59 ">To set the Activities View:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29961e59 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, enter Record Page Settings in the Quick Find box, and select **Record Page Settings**.
2. Select the default activities view for your org.
    
    ![Record Page Settings setup page, showing the two default activities view options, related lists and activity timeline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_record_page_settings_activities_view.png)
    
    If Einstein Activity Capture is enabled, the Activity Timeline option is required.
3. Click **Save**.
    
    If your record page doesn't immediately show the view you select, refresh the page. For custom Lightning pages, make sure that the relevant component for the activity view is present.