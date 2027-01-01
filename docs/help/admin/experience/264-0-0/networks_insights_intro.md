---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87c754a3021fc748ba249b1faded4971311275d1a612fb3eb9a5011f0e6e1454
title: Insights for Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_insights_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_insights_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67a966da8998205a8234938cfe9c34b9657b44463f3d8afe3fe655f375cba7b
description: Insights are reports that help community managers monitor activity and take action on that activity. Insights make it easier to manage day-to-day moderation tasks, encourage engagement, and drive member adoption. You can set up Insights to monitor new members, unanswered questions, newly created groups, trending topics, and even recent Chatter contributions. The main difference between Engagement Insights and dashboards are that Insights let you take immediate action on recent activity in your Experience Cloud site, and the reports in dashboards let you see trends.
products:
  - Experiences
release: "264"
---
# Insights for Engagement

Insights are reports that help community managers monitor activity and take action on that activity. Insights make it easier to manage day-to-day moderation tasks, encourage engagement, and drive member adoption. You can set up Insights to monitor new members, unanswered questions, newly created groups, trending topics, and even recent Chatter contributions. The main difference between Engagement Insights and dashboards are that Insights let you take immediate action on recent activity in your Experience Cloud site, and the reports in dashboards let you see trends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Let us do the setup work for you! Keep in mind that you can get preconfigured dashboards in the [Salesforce Communities Management package](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.") available for download on the AppExchange.

Insight reports provided in the package are 100% customizable. You can change the default page names, report folder mappings (except moderation report folder mappings), and even the report columns and filters at any time. So don’t be afraid to customize or change what you get in the package.

To map Engagement Insights dashboards, in a site’s Workspaces, click **Dashboards** | **Engagement**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example With an Insights report set up to track new members, community managers can quickly navigate to a new member’s profile to send them a welcome message.

![Screen shot of Insight report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_insight_report.png)

They can also access other reports about members directly from the Insights page using the drop-down menu.

![Screen shot of a mapped Insight page with the drop-down report menu expanded.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_insight_report_switch.png)

## View and Customize Engagement Insights

Use Engagement Insights to monitor recent activity and immediately take action. Engagement Insights help you manage day-to-day moderation tasks and keep up on adoption and engagement in your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18054e139">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e139 ">To view Engagement Insights in Experience Workspaces:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e139 ">
                  <p>Access Experience Management OR Manage Experiences OR Create and Set Up
                    Experiences</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e139 ">To customize Engagement Insights reports:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e139 ">Create and Customize Reports</td>

              </tr>
            </tbody>
          </table>

Each Engagement Insights page includes multiple reports. You can access these reports using the dropdown menu on the page. On the Engagement Insights page, links are automatically created for report fields such as Created By or Group Name. For posts, comments, and messages, you can even see the contents directly on the page.

Engagement Insights are powerful tools that you can use to perform mass-actions. For example, if a spammer attacks your site, you can select all the offending posts and click **Delete Post**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important Some Engagement Insights actions require special permissions. If you can’t perform an action, let your admin know.

1. Open Experience Workspaces.
2. Click **Dashboards** or **Moderation**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Your admin maps Engagement Insights pages. If the Dashboards or Moderation section doesn’t include any Engagement Insights pages, your admin hasn’t mapped them yet.
    
    Pages with mapped report folders appear when you expand the sections.
3. Click the Engagement Insights page you want to view.

- To access other Engagement Insights reports, use the dropdown menu.
- Take action! Only the first two actions are displayed on the page. To see more actions, click ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/list_view_down_arrow_lex.png) next to the displayed actions. You can select up to 100 rows at a time.
- To filter the report by relative and custom date ranges, use the dropdown date filter. Select one of the following relative date ranges: All Time, This Week, This Month, Last Month, Today, Yesterday, Last 7 Days, and Last 30 Days. You can also enter your own custom date range.
- To sort the report by a specific column, click the column heading. An arrow on the column indicates whether the report is sorted by ascending or descending order.
- To edit or customize the report, click ![Icon to edit the report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/bi_dashboard_pencil_icon.png) to open the report in your internal org. From there you can customize the report to fit your needs, such as adding or removing columns and updating the report filters.
- To edit the actions assigned to a page, click ![Icon to edit the actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/bi_dashboard_options_icon.png) to open the Edit Engagement Insights Actions page.
    
    Actions that appear on the Engagement Insights report are displayed based on the data returned in the report. For example, if the report returns data about a user, the **Freeze Member** and **Unfreeze Member** actions are displayed. If the report stops returning data, actions aren’t removed. However, when you go to update the actions, we let you know that some are no longer appropriate.
    
    Each Engagement Insights report can have its own actions. You can edit these actions at any time, but keep in mind that an Engagement Insights report must have at least one action. Actions displayed in the picklist on the Edit Engagement Insights Actions page are all the available and appropriate actions for your report, including custom actions.

Engagement Insights reports are automatically refreshed when you access them. You can also force an update.

## Create Custom Actions for Insights

Do more with Insights reports with custom actions. Say a spammer attacks your Experience Cloud site. You can create and use a custom action to remove all the spammer’s posts and comments with just one click. Custom Insights actions work with standard objects and custom objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18054e314">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e314 ">To create, edit, and set version settings for Visualforce pages:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e314 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e314 ">To edit custom Visualforce controllers:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18054e314 ">Author Apex</td>

              </tr>
            </tbody>
          </table>

When you click an Insights action in the report, behind the scenes a Visualforce page drives the action. The Visualforce page links to standard or custom objects using standard controllers or standard list controllers.

Here are the high-level steps of how to create a custom Insights action.

1. Create a Visualforce page.
    
    There are a few options you can use:
    
    - Use a standard controller
        
        Choose this option to create a Visualforce page that contains the same functionality and logic used in standard Salesforce pages. For example, if you use the standard Accounts controller, clicking a **Save** button in a Visualforce page results in the same behavior as clicking **Save** on a standard Account edit page.
    - Use a standard list controller
        
        Choose this option to create a Visualforce page that can display or act on a set of records. Examples of existing Salesforce pages that work with a set of records include: list pages, related lists, and mass action pages.
    - Use a controller extension that uses Apex
        
        Choose this option if you want to expose new functionality, customize the navigation through an application, use callouts or web services, or if you need finer control for how information is accessed for your page.
    
    All options work with standard objects and custom objects.
    
    For detailed information about these options, see the Visualforce Developer Guide.
2. Add your custom action to the Insights report.
    
    Actions are displayed based on the data returned in the report. Make sure that you have a report that is currently returning the data your action needs.
    
    1. Open Experience Workspaces.
    2. Navigate to the Insights report that you want to apply your new custom action to.
    3. On the report, click ![Gear icon for Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/list_view_charts_gear_icon.png) and then add your custom action from the picklist.
3. Ensure that your users have the correct permissions to complete your custom action.

Depending on how you set up your custom action, after the action is executed, the user either stays on the Insights page or is redirected to a page in your internal org. Unlike our standard Insights actions, users don’t receive the standard success or failure message for custom actions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Here’s an example of a custom action to delete all activity from an Experience Cloud site member. This custom action is great for cleaning up thesite after a spam attack.

Create a custom controller extension using an Apex class and use it in your Visualforce page. The following `DeleteAllActivityControllerExtension` class is an example of a custom controller extension.

```markup
public with sharing class DeleteAllActivityControllerExtension {

    private List<Id> ids;
    private String retURL;
    private Database.DeleteResult[] deleteResult = null;
    private Map<String, String> resultMap;
    private String success = 'success';
    private String failure = 'failure';
    
    public DeleteAllActivityControllerExtension(ApexPages.StandardController controller) {
        resultMap = new Map<String, String>();
        /* The IDs you select on the Insights page are stored in a comma separated string of IDs. 
        This string is passed in a parameter called "idsList" */
        String idsList = ApexPages.currentPage().getParameters().get('idsList'); 
        //The return URL to the Insights page is passed in a parameter called "retURL"
        retURL = ApexPages.currentPage().getParameters().get('retURL');
        ids = idsList.split(',');
    }
    
    public PageReference deleteAllActivity() {
        deleteFeedPosts();
        deleteFeedComments();
        //Include these two lines of code to be redirected to the Insights page after you click the action.
        PageReference retPage = new PageReference(retURL);
        retPage.setRedirect(true);
        Integer failureCount = calculateFailureCount();
        Integer successCount = ids.size() - failureCount;
        retPage.getParameters().put(success, String.valueOf(successCount));
        retPage.getParameters().put(failure, String.valueOf(failureCount));
        return retPage;
   }
   
   private void deleteFeedPosts() {
        List<FeedItem> feedItems = [Select Id, CreatedById FROM FeedItem WHERE CreatedById IN :ids];
        deleteResult = Database.delete(feedItems, false);
        //Update the resultMap with failures to calculate the failureCount
        if(deleteResult != null) {
            for(Integer i=0;i < deleteResult.size();i++) {
                if (!deleteResult.get(i).isSuccess()) {
                    for(Database.Error error : deleteResult.get(i).getErrors()) {
                        resultMap.put(string.valueOf(feedItems.get(i).CreatedById), failure);
                    }
                }
            }
        }
   }
   
   private void deleteFeedComments() {
        List<FeedComment> feedComments = [Select Id, CreatedById FROM FeedComment WHERE CreatedById IN :ids];
        deleteResult = Database.delete(feedComments, false);
        //Update the resultMap with failures to calculate the failureCount
        if(deleteResult != null) {
            for(Integer i=0;i < deleteResult.size();i++) {
                if (!deleteResult.get(i).isSuccess()) {
                    for(Database.Error error : deleteResult.get(i).getErrors()) {
                        resultMap.put(string.valueOf(feedComments.get(i).CreatedById), failure);
                    }
                }
            }
        }
   }
   
   private Integer calculateFailureCount() {
       Integer failureCount = 0;
       for (String result : resultMap.values()) {
            if (failure == result) {
                failureCount++;
            }
        }
        return failureCount;
   }
   
}
```

This code creates a **Delete All Activity** button in your Insights report. This button deletes all posts and comments for any selected members. If you wanted to delete all private messages and files too, you could expand the code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- This code example doesn’t include any permission checks. This custom action only works for admins.
- The IDs for the items you selected on the Insights report are passed to the Visualforce page using the `idsList` parameter.

The following Visualforce markup shows how the custom controller extension can be used in a page.

```markup
<apex:page standardController="User" 
extensions="DeleteAllActivityControllerExtension" action="{!deleteAllActivity}" 
/>
```

#### See Also

- [_Salesforce Help_: Visualforce Pages as Global Custom Actions](https://help.salesforce.com/apex/HTViewHelpDoc?id=custom_actions_vf_pages_for_global_actions.htm&language=en_US)
- [_Visualforce Developer Guide_: Standard Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_std.htm)
- [_Visualforce Developer Guide_: Standard List Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_about.htm)
- [_Visualforce Developer Guide_: Building a Controller Extension](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_extension.htm)