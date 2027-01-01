---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee73f487c8e8bba34b391c41d84aafec3d9c3478d2fa7396952e1e26e39b9597
title: Define Email Tracking Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_pixel_tracking_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_pixel_tracking_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c973cedeca39a6fd59078d64b7caae5cd32a53d02cda07b54f42f1a3cd0a6de2
description: You can control whether Account Engagement tracks email opens, which are based on a tracking pixel in your HTML email sends. Email opens are tracked in all business units by default, but an admin can change the setting in each business unit as needed. Other settings are provided for click tracking and Advanced Email Analytics data tracking.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Define Email Tracking Settings

You can control whether Account Engagement tracks email opens, which are based on a tracking pixel in your HTML email sends. Email opens are tracked in all business units by default, but an admin can change the setting in each business unit as needed. Other settings are provided for click tracking and Advanced Email Analytics data tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d61475e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61475e43 ">To turn email tracking settings on or off:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61475e43 ">Account Engagement Administrator role</td>

          </tr>
        </tbody>
      </table>

1. Open the settings for your business unit.
    - In Account Engagement, click ![the Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit**.
3. Select and deselect the tracking options as needed.
    - To turn off email open tracking, deselect **Track all email opens**. This turns off both pixel-based open tracking and implied open tracking based on link clicks.
    - To turn off other email information tracking in a business unit that includes the Advanced Email Analytics add-on, deselect **Track Advanced Email Analytics**.
    - To stop tracking link clicks through an Account Engagement tracker domain, deselect **Track email clicks**.
4. When prompted, confirm your selection, and then save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Custom redirects continue to work even if you turn off link click tracking.