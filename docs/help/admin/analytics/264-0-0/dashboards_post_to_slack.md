---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16093b6a53493053a7ef6096bca5081fd4abe1c637d4b4574de96b45b25d1bbf
title: Post Lightning Dashboards to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_post_to_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_post_to_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b895f27fd37d3bb91f62ed5f9cc463c01b8ddf97caf0c0174e57b1d78c5a67d
description: Share analytics with colleagues across your Slack workspaces and channels. Recipients can view dashboard details, share, subscribe, view a snapshot of the dashboard with the latest data, and quickly open the dashboard in Salesforce.
products:
  - Cross Cloud
release: "264"
---
# Post Lightning Dashboards to Slack

Share analytics with colleagues across your Slack workspaces and channels. Recipients can view dashboard details, share, subscribe, view a snapshot of the dashboard with the latest data, and quickly open the dashboard in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The CRM Analytics for Slack app is available for use where approved by a workspace admin and installed in Slack.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75396e88">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75396e88 ">To use CRM Analytics for Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75396e88 ">Connect Salesforce with Slack</td>

          </tr>
        </tbody>
      </table>

To set up the Post to Slack feature, complete these steps.

1. From Setup, in the Quick Find box, enter Slack, and then select **Slack Apps Setup**.
2. At step 2, click **Accept to agree to the Terms and Conditions**.
3. In the left navigation panel, select **CRM Analytics for Slack** and click **Agree and enable Slack integration**. For more information, see [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US).
4. Each user must then add CRM Analytics for Slack to their personal Slack sidebar and connect their Salesforce account. See [Add Apps in Your Personal Slack Sidebar](https://help.salesforce.com/s/articleView?id=slack.slack_apps_get_started.htm&type=5&language=en_US).

After setting up the feature, the Post to Slack icon appears on Lightning dashboards.

![Slack icon highlighted in a dashboard header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_crma_slack_post_lightning_dashboards_icon.png)

Click the icon to select the Slack workspace and channels where you want to share the dashboard. Optionally, type a message to accompany your post. The maximum number of channels available within the Post to Slack dialog box is 1000.

![Dialog to select workspace and channels in Slack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_crma_slack_post_to_slack.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Post to Slack is only available in channels that are not shared across multiple workspaces.

The post appears in the channels that you selected. Click the dashboard name to go to the dashboard in Salesforce.

![Posting in Slack of a dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_crma_slack_dashboard_posted.png)

Or click **View Details** to see more and access the Share, Subscribe, and View Snapshot actions.

![Lightning dashboard Details box with buttons for Share, Subscribe, and View Snapshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_crma_slack_dashboard_details2.png)

View Snapshot runs the dashboard in the background and creates a screenshot .png file. If you share your snapshot, keep in mind that others can see and share your personal view of your data.

#### See Also

- [CRM Analytics for Slack](https://help.salesforce.com/s/articleView?id=slack.crm_analytics_slack_app_intro.htm&type=5&language=en_US)