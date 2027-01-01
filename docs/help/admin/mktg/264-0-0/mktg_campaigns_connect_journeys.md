---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e547e3b7e34f6bf47412ab5b6da5acc5f97417047d4bb10922afbe8930c411de
title: Connect Marketing Cloud Engagement Journeys to Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_connect_journeys.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_connect_journeys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62acb7101573e499d032a096a9b128d4f9baf3ada47e7bd21fd1f9135b6edcf6
description: Organize journeys and enhance reporting by linking Marketing Cloud Engagement journeys to Campaigns. Connecting journeys to a Campaign helps group them into a larger marketing effort. It also automatically creates a grouped view of their marketing performance.
products:
  - Marketing
release: "264"
---
# Connect Marketing Cloud Engagement Journeys to Campaigns

Organize journeys and enhance reporting by linking Marketing Cloud Engagement journeys to Campaigns. Connecting journeys to a Campaign helps group them into a larger marketing effort. It also automatically creates a grouped view of their marketing performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94526e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94526e66 ">To manage and edit Campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94526e66 ">
              <p>Marketing Cloud Manager permission set, Marketing Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View
                Flows and Create and Edit Flows user permissions AND Permissions to all elements
                in the flow</p>
            </td>

          </tr>
        </tbody>
      </table>

[Set up reporting in Marketing Cloud Next.](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_reporting.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

In Journey Builder, connected journeys display an icon that indicates they’re associated with a Campaign.

1. From the Campaigns tab, create a campaign.
2. Name your campaign, enter the details that you need, and click **Save**.
3. Click **+** next to Journeys on the Campaign page.
4. Select your journeys in Marketing Cloud Engagement.
    - The journey can't already be connected to a Campaign.
    - A journey can be connected to only one Campaign.
    - Journeys must be in Draft, Running, Finishing, Paused, or Stopped mode.
    - There's a limit of 20 associated journeys per Campaign.
5. Click **Add**.