---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1932f5272f2e68a74feeaa1e4d419eda959d59666dd96d7fb30623bc0da9faca
title: Configure Field Service Mobile Settings for Electronic Visit Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_mobile_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_mobile_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9cbc298aed550031fbbddb3ca762558168f5ac4343476dbf02d07c30166d588
description: Streamline, optimize, and standardize the electronic visit verification process by customizing the settings of the Field Service Mobile app. Use these customizations to accommodate the unique business needs of your home health agency while helping your care resources in the field to automatically verify their visits.
products:
  - Health
release: "264"
---
# Configure Field Service Mobile Settings for Electronic Visit Verification

Streamline, optimize, and standardize the electronic visit verification process by customizing the settings of the Field Service Mobile app. Use these customizations to accommodate the unique business needs of your home health agency while helping your care resources in the field to automatically verify their visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183702e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183702e60 ">To configure mobile app settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183702e60 ">
              <p style="margin-bottom:0;">Field Service Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Field Service Mobile Settings**.
2. Next to the standard configuration named Field Service Mobile Settings, click **Show Details** from the dropdown menu.
3. In the Additional Settings section, review and update the default settings as needed.
    - **Geolocation Update Frequency in Minutes**: Enter the number of minutes between attempts to retrieve a care resource’s geolocation updates.
    - **Geolocation Update Frequency in Minutes (Background Mode)**: Enter the number of minutes between attempts to retrieve a care resource’s geolocation updates while the app is running in the background.
    - **Collect time zones for time sheet entries**: Select to capture time zones of work locations on time sheets.
    - **Record Data Cache Time in Minutes**: Enter the number of minutes that data is kept in the app’s local cache.
    - **Schedule Update Frequency Time in Minutes**: Enter the number of minutes between attempts to update a user’s schedule.
4. In the Automatic Status Change section, review and update the default settings as needed.
    - **Radius**: Enter the home visit radius (100–5,000 meters) that triggers a notification on status change to the care resource.
    - **Cancellation Period**: Enter the duration (10–600 seconds) that the timer is visible. After this time, the status changes automatically and can’t be canceled.
    - **Travel Status**: Select the status that indicates that a care resource is traveling to a home visit. We recommend selecting the Dispatched status.
    - **On-Site Status**: Select the status that indicates that a care resource is at a home visit. We recommend selecting the In-Progress status.
    - **Completed Status**: Select the status that indicates that a care resource completed a home visit. We recommend selecting the Completed status.
5. Save your changes.
    
    That’s it, you’ve configured the settings for the Field Service Mobile app. You can now proceed to set up the Verify Home Visit Electronically flow.

#### See Also

- [_Salesforce Help_: Manage Electronic Verification of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_verification.htm&type=5&language=en_US)
- [_Field Service_: Field Service Mobile Settings](https://help.salesforce.com/s/articleView?id=service.mfs_settings_details.htm&type=5&language=en_US)