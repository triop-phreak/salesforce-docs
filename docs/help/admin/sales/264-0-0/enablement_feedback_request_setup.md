---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1431373becf676a2fb188b754248786f7e8dafad040926b5e9432b08ac69a9e7
title: Set Up Surveys and Permissions for Feedback Request Exercises
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_feedback_request_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_feedback_request_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c61b9df7c638186c755b01a7b8e1e4ab7e7d8e66433ac96d1ba5fc08ace6b0
description: To let Enablement admins add assessment surveys to Feedback Request exercises in their Enablement programs, Salesforce admins must enable surveys and assign the appropriate permissions.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up Surveys and Permissions for Feedback Request Exercises

To let Enablement admins add assessment surveys to Feedback Request exercises in their Enablement programs, Salesforce admins must enable surveys and assign the appropriate permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14653e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14653e78 ">To enable surveys:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14653e78 ">System Administrator profile</td>
          </tr>
        </tbody>
      </table>

If you’re trying Enablement Lite, surveys aren’t included like they are with the full Enablement license. The default assessment survey, Discovery Call Assessment, isn’t provided. The Enablement Lite default permission sets still provide read access to surveys and create, read, edit, and delete access to related survey objects. You can give access to create surveys outside of these default permission sets. When you upgrade to full Enablement, the Enablement Resources Manager permission set group becomes available and includes access to create surveys by default.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_important.png)

Important Feedback Request exercises aren’t supported in Partner Enablement programs in Experience Cloud sites.

1. Enable surveys.
    1. From Setup, in the Quick Find box, enter Enablement, and then select **Enablement Settings**.
    2. Scroll to the Enable Surveys section, and click **Go to Survey Settings**.
    3. Turn on surveys.
        
        After you enable surveys, the Survey Settings page includes an option, Survey Owners Can Manage Responses. This option doesn’t apply to Feedback Request exercises in Enablement programs. When this setting is on, Enablement admins can export assessment survey information for other users who don’t have any Enablement permissions, such as managers or team leaders.
2. Verify that you have the latest available reports and dashboard widgets so Enablement admins can track Feedback Request exercises. See [Refresh the Enablement Reports and Dashboard](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_refresh.htm&release=264.0.0&type=5 "Enablement includes prebuilt reports and dashboards for tracking program performance and progress. Different reports and dashboards are available depending on whether you’re using Enablement Lite, full Enablement, or Partner Enablement. For all program types, you can make sure that your Enablement team can access the latest version of prebuilt analytics by refreshing the reports and dashboards in Setup. If your Enablement team has customized any of the prebuilt reports or dashboards, take care that you don’t override those customizations.").
3. Assign the Enablement Resources Manager permission set group to users who manage assessment surveys.

#### See Also

- [Enablement Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=sales.enablement_permissions.htm&release=264.0.0&type=5 "Enablement includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.")
- [Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5 "Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.")
- [Installing Enablement Programs from Managed Packages](https://help.salesforce.com/s/articleView?id=sales.enablement_package.htm&release=264.0.0&type=5 "Quickly bring programs to life in minutes by installing programs and all their dependencies, including measures and exercise content, from second-generation managed packages.")