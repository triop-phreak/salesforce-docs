---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e30e79ebe6d3b39c79ba276685339de18bf1a011c74e880c3586ab0e2b00badc
title: Set Up Sales Teams to See and Access Sales Channels in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_set_up_sales_teams_to_see_and_access_sales_channels_in_salesforce_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_set_up_sales_teams_to_see_and_access_sales_channels_in_salesforce_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b3e99aa0072b924b4587ece4f031e07c11b8da69915b69fcd718803355e29d8
description: To help your users find relevant sales channels when they need, give users access to see them in Salesforce and add sales channels to key places in Salesforce.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Up Sales Teams to See and Access Sales Channels in Salesforce

To help your users find relevant sales channels when they need, give users access to see them in Salesforce and add sales channels to key places in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22666e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22666e27 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22666e27 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22666e27 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22666e27 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note If you use the Service app for Slack, giving users access to see the Swarms object also gives those users access to see Service app swarms. Swarms are Slack channels that are linked to cases.

1. Set permission access for the Swarm object to Read (at least) to let users see or search for sales channels in Salesforce. See [Control Access to Objects](https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_objects).
2. Tell users to add the Swarms tab to their navigation bar. Doing so lets users see all sales channels created from either Slack or Salesforce from the Swarms list view. See the See All of Your Company’s Sales Channels in One List Section in [Find Relevant Sales Channels from Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_find_relevant_sales_channels_from_salesforce.htm&release=264.0.0&type=5 "Join in on the conversation. Locate sales channels where your colleagues are collaborating on key opportunities and accounts.").
3. Set up sales channel related lists. Related lists let users see which sales channels have already been created for records and easily navigate to the channels directly from Salesforce. To set up sales channel related lists, add the Sales Channels related list to the page layout for Account and Opportunity. Edit page layouts from Setup using Object Manager. See [Find Object Management Settings in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&type=5&language=en_US).