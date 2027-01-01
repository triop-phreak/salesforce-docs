---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51dbffb538964558e41315056604e65ce42e0695dd155157fc9709b47167b0d2
title: Share a Lightning Report or Dashboard Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_folders_share_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_folders_share_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c9866c3496f139599b30a46c8d455a1655eeab2bea1b094a0c03ad19b06b15
description: Use enhanced folder sharing to share a report or dashboard folder with users, groups, roles, or territories. Enhanced folder sharing is the default option for all orgs created after 2013.
products:
  - Cross Cloud
release: "264"
---
# Share a Lightning Report or Dashboard Folder

Use enhanced folder sharing to share a report or dashboard folder with users, groups, roles, or territories. Enhanced folder sharing is the default option for all orgs created after 2013.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18682e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18682e85 ">To share report folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18682e85 ">Manage Reports in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18682e85 ">To share dashboard folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18682e85 ">Manage Dashboards in Public Folders</td>

          </tr>
        </tbody>
      </table>

You can share a report or dashboard folder with up to 25 users, groups, roles, or territories from the UI. To share a folder with up to 500 users, groups, roles, or territories, use the folder sharing REST API.

1. Open the folders list on the Analytics, Reports, or Dashboards tab.
    
    - On the Analytics tab, click **Browse** and then click **Folders**.
    - On the Reports or Dashboard tab, select a folder view from the left panel.
2. Find the folder in the list, click ![Folder Actions Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_builder_group_menu_arrow.png), and select **Share**.
3. From the **Share With** dropdown, select who you want to share with.
    
    ![Folder sharing window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/analytics_folder_enhanced_share_with.png)
4. For **Name**, enter the name you want to match. The name must match the category (such as user, group, or role). For example, if you select **User** as the category, specify the name of a user.
5. Select the folder access level for the user, role, group, or territory.
    
    ![Selecting folder access levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/analytics_folder_enhanced_share_access.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note The Analytics tab doesn’t support sharing with partner roles. To share with a partner role, access the Share Folder window from the Reports or Dashboards tab.
6. Click **Share**. The sharing setting is applied to the Who Can Access list. Continue to add entries as needed. You can share with users, groups, roles, territories, or a combination. If a user is identified in more than one entity, the greatest permission is granted. For example, a group is added with view only, but a user in the group is also added with edit or manage permissions. In this case, the edit or manage permissions apply to that user. To delete a Who Can Access entry, click **X** to the right of the entry. To modify the access level for an entry, select a new access level.
    
    ![Modifying access levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/analytics_folder_enhanced_share_added.png)
7. When you’re done, click **X** in the upper corner of the dialog box to close it and return to the page you were on.

The folder is now available on the Folders list for organizing your Lightning reports or dashboards.

#### See Also

- [Manage Your Reports and Dashboards on Analytics Home](https://help.salesforce.com/s/articleView?id=analytics.analytics_home.htm&release=264.0.0&type=5 "The Analytics tab provides a modern and cohesive experience for organizing all your analytics content in one place. You can access all your reports and dashboards in a single location, making it easier for you to manage and analyze your data. Some of the enhancements you can experience in the Analytics tab include an improved search experience that helps you find the information you need more efficiently. Another enhancement is the organization of your data with Collections to curate analytics for a project or items that are the most relevant to you.")