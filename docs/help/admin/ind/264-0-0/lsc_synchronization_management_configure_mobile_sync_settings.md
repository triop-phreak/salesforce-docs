---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fc869b5f9476393f97183de121b0536dc5e61656f37697e7fd121ace1e76fba
title: Configure Mobile Sync Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management_configure_mobile_sync_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_mobile_sync_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0644731c1962f411ae62913c07ca7f6a33b2493c209d7c30f6b3e64155e1ebb5
description: Set the mobile sync settings at the org default or user profile level to determine the record synchronization details.
products:
  - Life Sciences
release: "264"
---
# Configure Mobile Sync Settings

Set the mobile sync settings at the org default or user profile level to determine the record synchronization details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153512e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153512e68 ">To manage mobile sync settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153512e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences Cloud mobile app compares the iPad's local time with the Salesforce user's time, allowing a tolerance of 120 seconds. If this tolerance is exceeded, the Device Sync Summary reports Error Code 420 (Time Mismatch). This error is informational and doesn't block sync operations. If you see this error, confirm that the iPad's date and time are set automatically under Date & Time settings, or that the timezone is explicit and correct if it's set manually. The user's TimeZoneSidKey is set correctly in Setup under Users. For example, America or New\_York.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Synchronization**, and then select **Mobile Sync Settings**.
3. From the Select Type dropdown, select the type of settings to configure. You can configure mobile sync settings for the org default or specific user profiles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note These settings use the Admin Console hierarchical framework. Before you configure them, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").
4. Select processing options and enter values to meet your business needs.
    
      
    | Setting | Description | Recommended Value |
    | --- | --- | --- |
    | Related Record Retrieve | Enables showing related record names for inaccessible records. The related record is read-only, preventing users from opening the inaccessible object. | Selected |
    | Mobile Non Wifi Data Limit in Megabytes | The limit in MB a user can download when not on wifi before a warning message is shown. | 25 |
    | Mobile Offline Days Limit | The maximum number of days a user can stay offline before they’re forced to synchronize. | 30 |
    | Mobile Timeout Period in Minutes | The number of minutes before the mobile app times out and returns the user to the PIN screen. | 60 |
    | Number of Items per Transaction | The maximum number of items to include in a transaction. | 10 |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Always keep **Related Record Retrieve** selected. When you deselect this setting, the mobile app doesn't sync the display names of related records to the device, and lookup fields, such as Account Name on an Account Plan, appear blank on the mobile app. This setting affects only the mobile app. The desktop site queries Salesforce directly, so its lookup fields are unaffected. If you deselect and later reselect Related Record Retrieve, users must run a full sync to repopulate the display names on the mobile app.
5. Save your work.
6. To push your changes to the Life Sciences Cloud mobile app, create a metadata cache.
    
    After users download the metadata cache, all changes appear in the mobile app immediately without a restart.

#### See Also

- [_Salesforce Help_: Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&type=5&language=en_US)