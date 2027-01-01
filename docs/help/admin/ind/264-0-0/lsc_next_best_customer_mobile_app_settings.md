---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79fdd75bf5780075aa5e6ed5176d8c3760d574cd4767696d3ad11e29c44a087e
title: Configure Next Best Customer Settings for Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_customer_mobile_app_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_mobile_app_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a113f7eb80899732ec8b1695af06d7c621c0f3784c1df47b159d53b354bfe8d5
description: Customize the required settings for the Next Best Customer components in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Configure Next Best Customer Settings for Mobile App

Customize the required settings for the Next Best Customer components in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207098e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207098e68 ">To configure the Next Best Customer component, actions, and scores:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207098e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Configure Sorting and Rationale Display Settings

Customize the sorting and rationale display settings for the Next Best Customer components in the Life Sciences Cloud mobile App.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Next Best Customer**, and then select **Next Best Customer Setting**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    - To apply the settings to all the profiles in your org, select **SOrg Default**.
    - To apply the settings to a specific profile in your org, select **Profile**.
4. Configure the Next Best Customer Sorting settings.
    
    - Select whether you want to allow sorting of top customers by distance.
    - Enter the account score threshold value that determines the number of top customers shown on the component. This value defines the number of accounts available for distance-based sorting, so that only this subset of top-scored accounts is sorted by proximity to ensure low-priority accounts don't surface just because they are nearby.
    
    Distance-based sorting applies only to accounts with geolocation data.
5. Select whether you want to show the rationale as a standard Salesforce chart on the Life Sciences Cloud mobile app.

To ensure accounts are accurately sorted by distance, geolocation data must be captured for primary address or preferred address. Distance is calculated from an account’s preferred contact point address to the user’s real-time location. If the account doesn't have a preferred address, the distance is calculated from its primary contact point address. To update the geolocation data, activate data integration rules on the Contact Point Address object, which uses the Google Maps API to determine latitude, longitude, and accuracy. Alternatively, you can manually update the data by selecting **Check for New Data** from the record’s action menu. For accurate distance calculations, ensure users have their device’s location services enabled.

## Enable Field History Tracking for Total Score

To display the account score history changing chart on the mobile app, enable field history tracking for Total Score of the Territory Account Score object. Whenever a user modifies Total Score field, its old and new field values are added to the History related list as well as the date, time, nature of the change, and user making the change.

1. From Setup, click **Object Manager** and then select **Territory Account Score**.
2. Select **Fields & Relationships**, and then select **Set History Tracking**.
3. In the Track old and new values section, enable Total Score.
4. Save your changes.

## Configure Quick Actions

Create quick actions with Next Best Customer as the location to allow users to perform actions directly from the Life Sciences Next Best Customers component.

For instructions on how to create a custom quick action, see [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&type=5&language=en_US).

## Enable Predefined Next Best Customer Filter

Give your users access to Next Best Customer filter-related actions by making the predefined filter available on the Account Search.

For instructions on how to enable the Next Best Customer filter, see [Configure Filters.](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_configure_filters.htm&type=5&language=en_US)