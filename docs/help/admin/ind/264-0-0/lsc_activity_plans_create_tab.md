---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34a12bd0fca9da6e3ec3cc3fd765d8dc3eef55af1498e5202a1bed8a67aa90a
title: Add a Tab for Activity Plan Reviews
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_create_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_create_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c780dacb6c026104e7c382637e74ddf82bfd28ab01fe718e8fa6d6fa6490bc18
description: Streamline the activity plan review cycle and help your users easily review the plan by creating a centralized, dedicated tab in the Life Sciences Commercial app or the Life Sciences Cloud mobile app. Grant access to the appropriate user profiles to make sure that this tab is visible only to your sales teams. Sales representatives can view, review, and request changes in the activity plans, while managers can view, approve, and update the activity plans, all from one place. Set up the tab on the mobile app so your sales teams can review and submit plans on the go. The Field Review phase is optional. If you decide not to allow it, you can manually set the status of the plan cycles to Approved.
products:
  - Life Sciences
release: "264"
---
# Add a Tab for Activity Plan Reviews

Streamline the activity plan review cycle and help your users easily review the plan by creating a centralized, dedicated tab in the Life Sciences Commercial app or the Life Sciences Cloud mobile app. Grant access to the appropriate user profiles to make sure that this tab is visible only to your sales teams. Sales representatives can view, review, and request changes in the activity plans, while managers can view, approve, and update the activity plans, all from one place. Set up the tab on the mobile app so your sales teams can review and submit plans on the go. The Field Review phase is optional. If you decide not to allow it, you can manually set the status of the plan cycles to Approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55333e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55333e64 ">To create a tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55333e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The Employee Review and Manager Review stages help ensure buy-in and catch errors before plan activation. Set realistic review periods; for example, 2 weeks for employee review and 1 week for manager review. Communicate review deadlines clearly to users. Use the review period to identify unrealistic goals, missing accounts, or territory assignment issues before the plan goes live.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Activity Plan Review is available on the web and, with an internet connection, on the Life Sciences Cloud mobile app for iPad.

To help you with this task, this video shows how to set up the activity plan review process.

If you aren’t able to watch the video in full screen mode, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Set Up the Activity Plan Review Process](https://salesforce.vidyard.com/watch/YgoK9rVjcf7yyhrnJdH8xv).

1. From Setup, use the Quick Find box to search for and select **Tabs**.
2. Under Lightning Component Tabs, click **New**.
3. In Lightning Component, select the component for the platform where you want the tab.
    
    We recommend creating only one tab, based on how your users work, on the web or on the mobile app.
    
    - For a tab on the web, select **lsc4ce:PlanCycle**.
    - For a tab on the Life Sciences Cloud mobile app, select **lsc4ce:PlanCycleModalWrapper**.
    
    To make Activity Plan Review available on both platforms, create a separate tab for each. Users then see a duplicate tab on the web and on the mobile app.
    
    Alternatively, to support both platforms with a single tab, select **lsc4ce:PlanCycleModalWrapper** and use it on both. On the web, this component requires more scrolling, and users select **Back** to return to the previous page.
4. Enter a label and name for the tab. For example, enter Activity Plan Review for the web tab or Activity Plan Review Mobile for the mobile tab.
5. Select a tab style.
6. Enter a description for the tab, and click **Next**.
7. Select the user profiles that require access to the tab, such as sales representatives and sales managers.
8. Save your changes.