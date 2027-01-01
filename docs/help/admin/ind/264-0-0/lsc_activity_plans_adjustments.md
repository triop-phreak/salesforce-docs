---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ce66d04723c33af5ec596c74d7501157085daa960e1382bdfe6c87918a84dee
title: Activity Plan Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7575ee001b8f652ab1e17bc8aedc6fbd57cf9012063b9d2f74393b708e5ec3b4
description: Provide sales representatives and other users with the flexibility to modify their activity plan goals and goal measures as required. Users can track activity types for accounts that aren't in the plan or track additional activity types for accounts that are already in the plan. Also, users can update goal measures and remove accounts from a plan. You can adjust activity plans from the web and the iPad.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Adjustments

Provide sales representatives and other users with the flexibility to modify their activity plan goals and goal measures as required. Users can track activity types for accounts that aren't in the plan or track additional activity types for accounts that are already in the plan. Also, users can update goal measures and remove accounts from a plan. You can adjust activity plans from the web and the iPad.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can only make adjustments for activity plans that are active and are of type Account Goal. You cannot make adjustments to activity plans that are of type Weighted Territory Goals. Also, you can only adjust activity goals for non-product based measures.

Users can create the following ad hoc requests:

- Add an activity type and set target goals for an account that’s not in the activity plan, thereby adding the account to the plan. Or, track additional activity types for an account that’s already in the activity plan. For the latter, users choose an activity type from the list of pre-existing activity types that are already part of the plan. In both scenarios when the reviewer approves the request, the system creates the corresponding provider activity goal measures.
- Removal of an account from an activity plan. When the reviewer approves the request, all the related provider activity goal measures are deleted.
- Modification of the assignee goals in an existing activity plan. When the reviewer approves the request, all the related provider activity goal measures are updated.

The Activity Plan Adjustment Request quick action appears in an Account record page’s highlights panel. It also appears in the dropdown for each account that’s listed in the following places.

- In the Aligned Accounts list on the Account tab
- In the Activity Plan filter on the Account tab
- In custom lists and filters on the Account tab
- On the Attainment Percentage tab of the Activity Plans component on the home page.

Make sure adjustments are within the threshold percentage defined for the activity plan. Adjustment requests adhere to date ranges for adjustment start and end dates for both the assignee and the reviewer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Adjustment requests don't support custom fields. Instead, you can define your own approval process and configure validation rules to approve adjustments. When a Provider Activity Plan Adjustment record's status is changed to "Approved", the PAPATerritoryUpdateHandler and the PAPAApproveProcessHandler trigger handlers automatically update and create the goals in the related Provider Activity Goal Measure and Provider Activity Goal records. See [Get Your Org Ready for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_org.htm&release=264.0.0&type=5 "Before ​you set up Activity Plans in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​").

- **[Prepare for Activity Plan Adjustments](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_prepare_adjustments.htm&release=264.0.0&type=5)**  
    Help users request for activity plan adjustments by setting up the relevant records and picklist values for creating adjustments. Configure a quick action button to create activity plan adjustments requests.