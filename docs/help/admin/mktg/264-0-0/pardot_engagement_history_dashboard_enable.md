---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3922ed034d2855a603d1e3f4383b1edf11e5815b22aea8be586c308e6630ab88
title: Turn On Engagement History Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_history_dashboard_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_dashboard_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0c7c9fdca6c5d8a6b718c9a279a47fa2f20e3f9469a26bb7a1c2da442155cb1
description: Start exploring Account Engagement marketing data on your Salesforce campaign, account, lead, contact, and person account records. Use Marketing Setup to turn on the feature and assign permissions. Then, embed a dashboard by adding the Engagement History Dashboard component to Lightning pages.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Turn On Engagement History Dashboards

Start exploring Account Engagement marketing data on your Salesforce campaign, account, lead, contact, and person account records. Use Marketing Setup to turn on the feature and assign permissions. Then, embed a dashboard by adding the Engagement History Dashboard component to Lightning pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Salesforce <strong>Professional</strong> (with API access),
                <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement <strong>Growth</strong>,
                  <strong>Plus</strong>, <strong>Advanced</strong>, or <strong>Premium</strong>
                  Edition</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111388e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111388e92 ">To enable <span>Engagement History</span> Dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111388e92 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111388e92 ">To view <span>Engagement History</span> Dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111388e92 ">Analytics View Only User permission set</td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find box, enter Engagement History, and then select **Engagement History**.
2. Jump to step 3 and turn on Engagement History Dashboards.
3. Using the Lightning App Builder, find the Engagement History Dashboard component in the Standard section, and drag it into a tab.
4. In Marketing Setup, assign the Analytics View Only User permission set to each user who wants to see the dashboard.
5. Customers using Plus, Advanced, or Premium editions with B2B Marketing Analytics can turn on access to up to three years of engagement data. (Optional)
    1. From Marketing Setup, in the Quick Find box, enter Analytics, and then select **B2B Marketing Analytics**.
    2. Click **Optional Features**, and expand **Identify Your Most Engaged Prospects**.
    3. Click **Enable Dataset**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If your account doesn’t have the system users Analytics Cloud Integration User and Analytics Cloud Security User, they’re added to your account when you enable Engagement History Dashboards.

It can take more than 24 hours for data to sync the first time. We recommend that you wait for data to appear before you assign access to users.