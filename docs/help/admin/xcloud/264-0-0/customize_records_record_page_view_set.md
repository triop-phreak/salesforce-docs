---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f073deb2f33c2cfc4c7c84f1833d811fe6f9cf37c7efd70ff4cab9ec0534bb1
title: Set the Default Lightning Experience Record Page View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_records_record_page_view_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_records_record_page_view_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4edd0bab1cb2c14fd9bb5d0be620e6cdee40152a1483604858e7b16f3a5241f9
description: Pick the default view for record pages in Lightning Experience. A record view determines how record information is organized and presented to users.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set the Default Lightning Experience Record Page View

Pick the default view for record pages in Lightning Experience. A record view determines how record information is organized and presented to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145476e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145476e59 ">To set the Lightning Record Page View:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145476e59 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, enter Record Page Settings in the Quick Find box, and select **Record Page Settings**.
2. Select the default Lightning Experience record page view.
    
    ![Record Page Settings setup page, showing the two default record page view options, Full view and Grouped view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_record_page_settings_record_page_view.png)
3. Click **Save**.
    
    If objects have a custom default record page assignment, a window appears listing them.
    
    ![A popup window for enabling your selected view to record pages that already have custom assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_record_page_settings_custom_assignments.png)
4. Click **Enable**.
    
    The new view applies to the objects you select and all objects that don’t have specific custom assignments. The custom pages for the selected objects are unassigned as part of this process but you can reassign them in the Lightning App Builder.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If your record page doesn't show the view you select, refresh the page.
    
    You can assign Full view or Grouped view to specific apps, record types, or profiles by creating a new Lightning page and cloning it from the desired view.