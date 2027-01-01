---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95a055e09b97a703a2b147537925b206877343296643e56f805ae610d79becc0
title: Configure Medical Insights Feed on Web
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_feed_web.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_feed_web.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7659be4c94ea66580901415787ff3ca1df751b7fd120280fbb4325fc2bb24451
description: Streamline navigation for your users by surfacing the Medical Insights Feed tab directly within the Life Sciences Commercial app. To ensure seamless access, either set the tab as the default view for relevant user profiles, or assign the appropriate permission sets to grant visibility across the app.
products:
  - Life Sciences
release: "264"
---
# Configure Medical Insights Feed on Web

Streamline navigation for your users by surfacing the Medical Insights Feed tab directly within the Life Sciences Commercial app. To ensure seamless access, either set the tab as the default view for relevant user profiles, or assign the appropriate permission sets to grant visibility across the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70203e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70203e68 ">To manage insights quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70203e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Make the Medical Insights Feed tab for users by configuring Profiles.
    1. From Setup, in the Quick Find Box, find and select **Profiles**.
    2. Click **Edit** next to the profile you want to add the tab settings.
        
        For example, Field Sales Representative.
    3. In the Profiles Setup page, under Tab Settings, select the Medical Insights Feed as **Default On**.
    4. Save your changes.
2. From Setup, in the Quick Find box, enter Users, and then select **Users** to assign the permission sets to show the Medical Insights Feed tab in the app.
    
    See [Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).
    
    Users can access the Medical Insights Feed from the App Launcher.