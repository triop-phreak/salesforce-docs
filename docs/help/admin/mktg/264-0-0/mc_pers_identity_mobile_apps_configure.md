---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30b040d200fbd179f5ea0c8faae6a53e80f4dfafdda5207aaf9047649b3cedd
title: Configure the Identity System for Mobile Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_mobile_apps_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_mobile_apps_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 583cc78cbbe8215d32fa7d58b736aad29311376dea1df7d60eaabb62ad39ddf3
description: Select the identity attribute that Personalization uses for identity lookup and merging user profiles in mobile apps. If you have active mobile app campaigns, changing this setting can impact the content that appears for those campaigns.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure the Identity System for Mobile Apps

Select the identity attribute that Personalization uses for identity lookup and merging user profiles in mobile apps. If you have active mobile app campaigns, changing this setting can impact the content that appears for those campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61407e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61407e38 ">To configure the identity system:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61407e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Settings** | **General Setup**.
2. Expand **Advanced Options**.
3. From the **Select the Identity attribute to use as the Mobile app Identity** dropdown, select the identity type.
4. Save your work.

#### See Also

- [Identity System for Mobile Apps](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_mobile_apps_about.htm&release=264.0.0&type=5 "The Personalization identity system enables you to select a default identity attribute to match users between your mobile application and Personalization. Personalization uses only one identity attribute in looking up and merging mobile app events.")