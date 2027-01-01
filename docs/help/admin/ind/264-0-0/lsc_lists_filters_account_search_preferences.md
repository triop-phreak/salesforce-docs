---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7911a73c0e53858e403c1cbf7a4e915b4588c8f6929763cfea8d95d90768a861
title: Customize How Accounts Are Displayed in Lists and Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_account_search_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_account_search_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac05670edce04de1c231a5906208aac2110fff33bd0372e62ebb7b44209166cb
description: Control how accounts appear in the Life Sciences Cloud for Customer Engagement lists and filters.
products:
  - Life Sciences
release: "264"
---
# Customize How Accounts Are Displayed in Lists and Filters

Control how accounts appear in the Life Sciences Cloud for Customer Engagement lists and filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77565e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77565e66 ">To configure lists and filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77565e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, create account and person account record types so users can use these record types to filter and refine their account lists. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US).

1. From the App Launcher, select **Admin Console**.
2. Select **Account Management**, and then select **Account Search Preferences**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the Additional Search Preferences section, configure the search settings.
    1. To turn on map view on mobile, select **Show Accounts in a Map View**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note To show accounts accurately in map view, verify that the primary or preferred address includes geolocation data. To update this data, activate data integration rules on the contact point address, which uses the Google Maps API to calculate latitude, longitude, and accuracy. Alternatively, manually update the data by selecting **Check for New Data** from the record's action menu. For accurate distance calculations, turn on location services on the devices.
    2. From the Account Record Type APIs section, move the record type filters that you want to use to the **Selected** list.
        
        These filters are included by default: All, HCP, and HCO. HCP includes accounts where the `IsPersonAccount` field on the account object equals `True`. HCO includes accounts where the `IsPersonAccount` field equals `False`.
    3. To define the default account type filter, select an option from Default Account Type Filters.
        
        Make sure that your default filter is in the Selected Values list. If it isn’t in the list, the default is All.
    4. Save your changes.