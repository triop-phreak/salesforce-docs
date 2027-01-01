---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d21a23d2ade9bf48b3a32594b6023a1568ce2adcc17dbefc556d894ad4552d8
title: Create a Personalized Report Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_create_personalized_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_create_personalized_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0e3561d85cf85f739aec33c4506eea903365e817d98e97d52724d1f9a8c1a20
description: Create a report that dynamically shows results that are personalized for each user. For example, create an opportunity report for your sales team with a filter that personalizes the results for each opportunity owner when they open the report.
products:
  - Cross Cloud
release: "264"
---
# Create a Personalized Report Filter

Create a report that dynamically shows results that are personalized for each user. For example, create an opportunity report for your sales team with a filter that personalizes the results for each opportunity owner when they open the report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36665e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36665e84 ">To add or edit a filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36665e84 ">
              <p>Create and Customize Reports</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Report Builder</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36665e84 ">To edit a filter while viewing a report in Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36665e84 ">Run Reports</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Reports**.
2. Click **New Report**.
3. Select a report type, and click **Start Report**.
4. On the Filters tab, click **Add Filter**.
5. Select a user-related field, such as Opportunity Owner or Created By.
6. In the filter options, click **Use relative value**.
    
    This option dynamically changes the filter value to the currently signed-in user. The filter value $USER matches the Name field (First Name and Last Name) of the currently signed-in user, not the username or user ID.
7. To save the filter, click **Apply**.
8. To save and run the report, click **Save & Run**.
9. Name your report and choose a folder to save your report.
10. To verify that the report is working correctly, you can log in as different users to see if the report dynamically updates to show personalized results for each user.