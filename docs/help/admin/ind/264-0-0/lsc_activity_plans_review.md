---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a4c11cff27123fbb6c15ecaab65500eed1a28c954bbf40fd4245109a50e408d
title: Activity Plan Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f8c29698ff87610902bd0293e2f79af609296e224cff723498affb629525f7a
description: Activity plans offer extended capabilities, such as Activity Plan Review. Find out more about the Activity Plan Review lifecycle conducted by employees (field reps), managers, and admins.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Review

Activity plans offer extended capabilities, such as Activity Plan Review. Find out more about the Activity Plan Review lifecycle conducted by employees (field reps), managers, and admins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Activity Plan Review is available on the web and, with an internet connection, on the Life Sciences Cloud mobile app for iPad.

After the Activity Plan admin creates a plan and associates it with goals and territories, the next step is to move the plan through three review stages. The three personas involved in the review lifecycle are employees (or field reps assigned to a territory), managers, and admins who provide the final approval.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The Review tab supports activity plans of type Account Goal only. You can't review plans of type Weighted Territory Goals on this tab. If the territory that you're reviewing has only a Weighted Territory Goals plan and no Account Goal plan, the tab shows the error **There is no Activity Plan for territory territory name**. To view Weighted Territory Goals plans, use the Activity Plan By Product component.

- The Activity Plan admin updates the plan's status from In Progress to Employee Review, opening the plan up for employees to view their goals. The Update Activity Plan Status batch job can automate this transition based on configured review dates.
- In the Employee Review stage, field representatives review their assigned goals. If needed, they propose modifications before submitting the plan for manager approval. The Update Activity Plan Status batch job updates the plan's status to Manager Review.
- In the Manager Review stage, the manager reviews the field reps' suggestions and proposals, and submits the plan for the final round of review. The Update Activity Plan Status batch job updates the plan's status to Submitted. The Activity Plan admin must manually update the status to Admin Review.
- In the Admin Review stage, the admin checks the final changes. If the plan is approved, the admin activates the plan and changes the status of the plan to Approved. This means that the plan is live. The Calculate Provider Activity Goal Measures batch job begins tracking the scheduled and completed activities against the goals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Editing and submitting a goal on the Review tab only advances the plan's review status. It doesn't save the edited goal value. Only the admin's manual update as part of final approval and activation saves the goal value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Admin Review process can be configured by using standard reports and customized as per your organization's needs.

To learn more about the activity plan status, see [Activity Plan Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_setup.htm&release=264.0.0&type=5 "To configure an activity plan, define the time period, activity types, goals, and metrics. But before you start setting up records, learn about the activity plan statuses and activity plan types.").

**How the Review tab determines a user's role**

The review lifecycle stages (Employee Review, Manager Review, Submitted, Admin Review, and Approved) describe the plan's status. Separately, when a user opens the Review tab, the tab classifies that user's role for each plan based only on their active Enterprise Territory Management (ETM) membership. This role check is evaluated per plan and is distinct from the lifecycle stages.

- **Employee (Sales Rep)**: The user is an active member of the plan's own territory.
- **Manager**: The plan's territory has a parent territory, and the user is also an active member of that direct parent territory.
- If both conditions are true, the tab intentionally blocks the user with the error **Employee is Manager on this territory**.
- If neither condition is true, the tab blocks the user with the error **Neither Employee nor Manager**.

Only active UserTerritory2Association records (IsActive = true) count toward this check, and the Manager check is against the direct parent territory only. This territory role check yields only the Employee or Manager role. Admin isn't a territory-derived role on the tab—it's the lifecycle stage and persona represented by the Admin Review status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note RoleInTerritory2 values, permission sets (such as Life Sciences Commercial Admin), and profiles (such as System Administrator) don't affect this role check. Changing them doesn't clear a blocking error.

Prerequisites

To ensure that the Activity Plan Review is working as intended, verify that the prerequisite configurations are in place.

- [The Activity Plan Review tab is visible](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_create_tab.htm&release=264.0.0&type=5 "Streamline the activity plan review cycle and help your users easily review the plan by creating a centralized, dedicated tab in the Life Sciences Commercial app or the Life Sciences Cloud mobile app. Grant access to the appropriate user profiles to make sure that this tab is visible only to your sales teams. Sales representatives can view, review, and request changes in the activity plans, while managers can view, approve, and update the activity plans, all from one place. Set up the tab on the mobile app so your sales teams can review and submit plans on the go. The Field Review phase is optional. If you decide not to allow it, you can manually set the status of the plan cycles to Approved.") to users.
- In the admin console's Activity Plan tile, [the rating column is defined](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_ratings_lists_filters.htm&release=264.0.0&type=5 "Help your sales representatives and sales managers view and analyze the granular details of activity plans by configuring ratings, lists, and filters. With these configurations, your users can set up Activity Plan filters in the Planner and in the Next Best Customer component on the home page. Users can also see dedicated list view filters on the Account record page, and use default ratings for filtering Activity Plan records."). This helps managers and admins review the reasons for adding or removing accounts.
- The Suggested Activity field is added to the Provider Activity Goal Measure's page layout.
- The roles are assigned to users.
- At each stage, the corresponding status of the plan is correctly assigned.

To read about each type of review, see [Review and Submit Activity Goals for Manager Approval](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_submit_manager_approval.htm&release=264.0.0&type=5 "As a sales representative, review the activity plans and provider activity goals that are assigned to you by your organization’s activity plan administrator. You can view the account details for your assigned territory and propose adjustments to the goals.") and [Review and Submit Activity Goals for Final Administrator Approval](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_submit_admin_approval.htm&release=264.0.0&type=5 "As a sales manager, review the provider activity goals and measures submitted by your sales representatives. Validate and accept the changes proposed by the sales representative, with or without further modifications, and then submit the goals and measures to the activity plan administrator for final approval.").