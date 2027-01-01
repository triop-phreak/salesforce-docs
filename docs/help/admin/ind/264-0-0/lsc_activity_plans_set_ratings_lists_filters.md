---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277b0656a664ca7ac9a24a7fdf2ec733f310300b527dc53d6847d5653e26f146
title: Set Up Ratings, Lists, and Filters for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_ratings_lists_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_ratings_lists_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74e06b8e53f655b293a2bef3721a0ebbffe40460afb00f35c1bd515bfe00973f
description: Help your sales representatives and sales managers view and analyze the granular details of activity plans by configuring ratings, lists, and filters. With these configurations, your users can set up Activity Plan filters in the Planner and in the Next Best Customer component on the home page. Users can also see dedicated list view filters on the Account record page, and use default ratings for filtering Activity Plan records.
products:
  - Life Sciences
release: "264"
---
# Set Up Ratings, Lists, and Filters for Activity Plans

Help your sales representatives and sales managers view and analyze the granular details of activity plans by configuring ratings, lists, and filters. With these configurations, your users can set up Activity Plan filters in the Planner and in the Next Best Customer component on the home page. Users can also see dedicated list view filters on the Account record page, and use default ratings for filtering Activity Plan records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82456e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82456e66 ">To set up ratings, lists, and filters for Activity Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82456e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Configure ratings](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_create_ratings_layout.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For Activity Plan Review to work as intended, in the Ratings section, the object you select must be Account or Provider Account Territory Info (PATI), and the field you choose must be a picklist field. Ensure that users have access to the selected field.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plan** and then select **Activity Plan Settings**.
3. Choose whether to apply the settings org-wide or to a particular user profile.
4. Under the Rating Setting section, select an object and a field.
    
    This field defines what the Rating column shows on the Activity Plan Review tab. Users can sort the accounts within the Activity Plan Review tab by this rating.
5. Under the Table View Settings section, select whether you want to show activity plans or weighted activity plans on the Accounts page.
6. Save your changes.