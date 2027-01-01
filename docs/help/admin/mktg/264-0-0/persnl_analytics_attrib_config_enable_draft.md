---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfdb3a215152350159efe27bbfc9647be1df3c19f51ad326802ca98fe22ee57b
title: Enable a Draft Attribution Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_attrib_config_enable_draft.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_enable_draft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2fd08f120a017832bc15e814acc92406d8e0361a5ac0ea668a9420f091776c
description: There are many reasons to make a draft of an attribution configuration. You can let people check the configuration before enabling it. You can also create different attribution configurations to get different attribution data, and turn those configurations on at different times or under different conditions. You can enable a draft attribution configuration at any time.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Enable a Draft Attribution Configuration

There are many reasons to make a draft of an attribution configuration. You can let people check the configuration before enabling it. You can also create different attribution configurations to get different attribution data, and turn those configurations on at different times or under different conditions. You can enable a draft attribution configuration at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28614e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e38 ">To enable a draft attribution configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e38 ">Personalization Intelligence User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Attributions**.
2. Locate and open the draft attribution model that you want to enable.
3. Click **Enable**.
4. Create the Personalization Point output data model objects (DMOs) that you want to use when gathering attribution data. The attribution model uses two separate data model objects when gathering data‌. When creating these DMOs, make sure to name them differently.
    
     
    | Data Model Object | Description |
    | --- | --- |
    | Personalization Point Output DMO | This DMO gathers personalisation point-specific attribution data. |
    | Personalization Point Content Output DMO | This DMO gathers content-specific attribution data. |
5. Click **Enable**.

#### See Also

- [Visualize Personalization Attribution Intelligence](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attribution_intelligence.htm&release=264.0.0&type=5 "Attribution intelligence leverages engagement data from attribution models to provide deeper insights into the effectiveness of the personalized output you build with Salesforce Personalization. The attribution intelligence dashboard and analytics highlight how engagement with specific personalization points or personalized content relate directly to business goals and important performance indicators.")
- [Types of Salesforce Personalization Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_types.htm&release=264.0.0&type=5 "The Salesforce Personalization Intelligence app provides two types of analytics‌ — ‌Personalization pipeline intelligence and Personalization attribution intelligence.")
- [View Attribution Intelligence for Active Attribution Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_view.htm&release=264.0.0&type=5 "You can view analytics for active attribution configurations using the attribution intelligence dashboard. Attribution intelligence provides analytics for all personalization points and all associated content.")
- [Using the Personalization Attribution Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_attrib_intelligence_using.htm&release=264.0.0&type=5 "Use Attribution Intelligence dashboards in Salesforce Personalization to view funnel stage conversions related to a specific attribution model and analytic totals for each stage.")
- [Disable or Delete an Attribution Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_disable_delete.htm&release=264.0.0&type=5 "You can disable or delete an attribution configuration at any time.")