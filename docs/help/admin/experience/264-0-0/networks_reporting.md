---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 974a8a0288a724f7c3bc5bf8e1fa04eb2842fdd27c7e58479931a30db41e0a0a
title: Track Site Activity with Custom Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c2a94eb095c68a6aa1173fe46c6dc28c2a06a2d0d775f9a445173c6ccc65498
description: Create custom reports to track usage, moderation, and other activity in your Experience Cloud site.
products:
  - Experiences
release: "264"
---
# Track Site Activity with Custom Reports

Create custom reports to track usage, moderation, and other activity in your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d27450e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">To create custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">To create and share dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">To report on Chatter Messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e81 ">Moderate Experiences Chatter Messages</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

To monitor the health of your Experience Cloud site, create custom report types and then create a report using that custom report type. If you want your community managers to see your report, create or edit a dashboard to include your report and then map the updated dashboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Only reports that are based on the Networks object show Experience Cloud site-specific information. By using reports based on the Networks object, you can create one custom report and use it across all your sites.

Use the following table to get started with reporting for Experience Cloud sites.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.248175182481752%">
          <col style="width:41.60583941605839%">
          <col style="width:40.14598540145985%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27450e170">High-level usage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27450e173">Primary Object &gt; B (Child Object) &gt; C (Child Object, If Applicable)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27450e176">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Chatter Usage</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Chatter Messages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the private message activity.<sup>1</sup></td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Chatter Usage</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Feed Revisions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on posts and comments that your members have edited.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Chatter Usage</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on groups. </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Network Audits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">
              <p>Create reports on all moderation activity and history.</p>
              <p style="margin-bottom:0;">To report on moderation
                activity in private Chatter messages, filter the report by <samp class="parmname">Audited Object
                  Type</samp> (on the Network Audits object) to equal <samp class="parmname">Chatter
                  Message</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Members &gt; Network Activity Audit — Moderators</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on members who either flagged items or moderated a flagged
              item.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Members &gt; Network Activity Audit — User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the members whose items were flagged, blocked, or
              replaced.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Members &gt; User Login</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on frozen members.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">
              <p>Networks &gt; Network Moderations &gt; Content Documents</p>
              <p>Networks &gt; Network
                Moderations &gt; Feed Posts</p>
              <p>Networks &gt; Network Moderations &gt; Feed
                Comments</p>
              <p style="margin-bottom:0;">Networks &gt; Network Moderations &gt; Private Messages</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on content that is currently flagged. These reports allow you to
              see the actual contents of the flagged item. For example, you can see the contents of
              a flagged private message to easily determine if the message is spam.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Moderation</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Unpublished Feed Entities &gt; Feed Posts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create report on posts that are pending review and approval.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Public Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Network Public Usage Daily Metrics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the daily public site page views and unique visitors. </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Recommendations</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Recommendation Metric</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on custom recommendation usage.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Topic Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Topics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on topic activity.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">Topic Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Topic Assignments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on topic assignments. </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">User Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Network Activity Daily Metrics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the daily number of posts and comments by member type. </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">User Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Members &gt; Login History</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on login activity. This report includes only direct logins to the
              site. If a user logs in to an org and then switches to a site, their login activity
              isn't included.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">User Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Membership Daily Metrics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the daily count of total active members, new members added, and
              external member logins by member type. </td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">User Activity</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Network Unique Contributor Daily Metrics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">Create reports on the unique daily contributors. A member is counted as a
              contributor if they posted or commented on a group or a user profile.</td>

          </tr>
          <tr class="">
            <td data-label="High-level usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e170 ">User Profile Photos</td>

            <td data-label="Primary Object > B (Child Object) > C (Child Object, If Applicable)" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e173 ">Networks &gt; Site Members</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27450e176 ">To report on user profiles with or without photos, filter the report by
              <samp class="parmname">Has Profile Photo</samp> (on the Site Members object) to equal
              <samp class="parmname">True</samp> or <samp class="parmname">False</samp>.
            </td>

          </tr>
        </tbody>
      </table>

## Create a Report for a Site

Create a custom report to gauge the success and engagement levels on your Experience Cloud site.

1. Create custom report types based on the Networks object. Only reports that are based on the Networks object show Experience Cloud site-specific information in Experience Workspaces. You can create reports based on other objects and expose them in Experience Workspaces. Keep in mind that they show data from across your org, not just for the site in which you’re viewing them.
2. Select Networks as the primary object, and the appropriate child object in your custom report type depending on what type of analysis you want to do.
3. Use the custom report type to create a report.

Be sure not to filter the report by Network ID. Filtering by Network ID ensures that the report dynamically displays data for the Experience Cloud site that you view it from. When you add a Network ID filter, it causes the report to show data only for the site with that Network ID. The report shows this limited data, regardless of which site you view it in.

#### See Also

- [Report on Experience Cloud Sites with AppExchange Packages](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.")
- [_Salesforce Help_: Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)