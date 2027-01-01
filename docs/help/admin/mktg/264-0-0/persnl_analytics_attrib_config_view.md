---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b77ccd3129a06374e9be308656d8d092dccc0f4b0b4a41f4e3d1c35f6904db8f
title: View Attribution Intelligence for Active Attribution Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_attrib_config_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f09586e6c3db3d02216e9bcd65e3ba925a6a023c3c8c7acf0d5093bdca77694
description: You can view analytics for active attribution configurations using the attribution intelligence dashboard. Attribution intelligence provides analytics for all personalization points and all associated content.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# View Attribution Intelligence for Active Attribution Configurations

You can view analytics for active attribution configurations using the attribution intelligence dashboard. Attribution intelligence provides analytics for all personalization points and all associated content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24899e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24899e37 ">To view attribution intelligence results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24899e37 ">Personalization User</td>

          </tr>
        </tbody>
      </table>

When viewing attribution analytics, keep these considerations in mind:

- Attribution analytics update every 24 hours from the time that you create the attribution configuration.
- You can choose to update attribution analytics manually by clicking **Update Analytics Now** on any attributions tab. However, you can start only one manual analytics update an hour.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To make sure that you have enough attribution data to provide quality analytics, we recommend not manually updating the analytics for the first 24 hours after creating the attribution configuration.
- Manual analytics updates operate independently from scheduled analytics processing. Starting a manual update doesn’t affect when a scheduled analytics process starts or affect a scheduled analytics process that is currently running.

To view attribution analytics:

1. From the App Launcher, search for and select **Attributions**.
2. Locate and open the active attribution model that you want to view attribution intelligence for.
3. Click the **Analytics** tab.

#### See Also

- [Visualize Personalization Attribution Intelligence](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attribution_intelligence.htm&release=264.0.0&type=5 "Attribution intelligence leverages engagement data from attribution models to provide deeper insights into the effectiveness of the personalized output you build with Salesforce Personalization. The attribution intelligence dashboard and analytics highlight how engagement with specific personalization points or personalized content relate directly to business goals and important performance indicators.")
- [Using the Personalization Attribution Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_attrib_intelligence_using.htm&release=264.0.0&type=5 "Use Attribution Intelligence dashboards in Salesforce Personalization to view funnel stage conversions related to a specific attribution model and analytic totals for each stage.")