---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56acc3e61a3203199318cbba3ff29c7d409c69cc7e8a5e6ad1cd4154b6ea263e
title: Configure Medical Insights Feed on Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_feed_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_feed_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8bddcfec7fb27a7d26459dcfa3774324887cbfe8825ed1fc28ca71bdd6ec0f8
description: Give your users access to Medical Insights Feed by adding the custom tab in the Life Sciences Cloud Mobile app.
products:
  - Life Sciences
release: "264"
---
# Configure Medical Insights Feed on Mobile

Give your users access to Medical Insights Feed by adding the custom tab in the Life Sciences Cloud Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95041e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95041e68 ">To manage insights quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95041e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Enable mobile-specific settings for Medical Insights.
    1. From Setup, in the Quick Find Box, find and select the **Life Sciences Commercial** app.
    2. Click **Admin Console**, and then click **Insights**.
    3. In the Insights Setup page, click **Insights Settings**.
    4. In the Mobile-Specific Settings, select **Let users access standard and custom insights tab in the mobile app**.
2. Make the Medical Insights Feed tab as default for relevant profiles on mobile.
    1. From Setup, in the Quick Find Box, find and select **Profiles**.
    2. Click **Edit** next to the profile you want to add the tab settings.
        
        For example, Field Sales Representative.
    3. In the Profiles Setup page, under Tab Settings, select the Medical Insights Feed as **Default On**.
    4. Save your changes.
3. Add the Medical Insights Feed tab to the navigation menu list.
    1. From Setup, in the Quick Find box, find and select **App Manager**.
    2. Go to Life Sciences Commercial in the list.
    3. Click the ![arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lex_icon_action_list_item_dropdown.png)icon, and click **Edit**.
    4. Select Navigation Items from the App Settings section.
    5. Find and select **Medical Insights Feed** and move it to Selected Items.
    6. Save your changes.
4. Generate the Metadata Cache to make sure the Medical Insights Feed tab is accessible for users on the mobile app.
    
    See [Generate a Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).