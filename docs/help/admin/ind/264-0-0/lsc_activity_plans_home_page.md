---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c6f5281de42fed0f399153e050ad3b0e9b32a0029df039011e92a321b8bee6e
title: Activity Plan Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_home_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_home_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45dbeb6919cbff4e0b4520bbd394ea8fdb507d7ecb08f2edf3bc413f33b66910
description: The home page of the Life Sciences Commercial app gives sales representatives and managers a data-rich view of their activity plan goals. The embedded Activity Plan component pairs a high-level goal summary with a granular, product-by-product performance view, set as the default experience to surface strategic goals. Apply filters to compare actual and potential goal completion rates.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Home Page

The home page of the Life Sciences Commercial app gives sales representatives and managers a data-rich view of their activity plan goals. The embedded Activity Plan component pairs a high-level goal summary with a granular, product-by-product performance view, set as the default experience to surface strategic goals. Apply filters to compare actual and potential goal completion rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Activity Plan homepage shows the Activity Plan by Product component on the Web, and the Activity Plan Progress component on the iPad, if configured. Find out more about the key characteristics of the components on the Activity Plan homepage.

- The Activity Plan By Product component is only available for activity plans of type Account Goal and Weighted Territory Goal. It's not available for activity plans of the type Account Goal Shared.
- The Activity Plan By Product component shows data for the active territory in the Territory Switcher. For that territory, it shows one active activity plan of type Account Goal and one of type Weighted Territory Goal. To see the plans for a different territory, select it from the Territory Switcher.
- When the Activity Plan trigger handlers are active, you can activate only one activity plan of each type for a territory in a given time period. To enforce this limit, make sure the [Activity Plan trigger handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_org.htm&release=264.0.0&type=5 "Before ​you set up Activity Plans in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​") are active.
- When you add the Activity Plan By Product component to any page other than the home page, the default version shows on both web and mobile.
- The Activity Plan Progress widget assigns one of three statuses based on a field user's completed activities compared to the expected count at an even pace across the cycle. A field user who has completed 110% or more of expected activities is Exceeding pace. Between 90% and 109% is At Pace. Less than 90% is At Risk. For example, if a cycle is 100 working days long and the target is 120 activities, a field user on day 50 is expected to have completed 60 activities. If they've done 57, that's 95% of expected, so they would be At Pace. The band accounts for normal day-to-day variation, such as scheduling gaps, holidays, or call cancelations. These thresholds aren't configurable.
- Completed and planned activity plans are represented by blue and purple progress bars, respectively. When the progress of the completed and planned activity plans are equal, only the blue bar is visible because it overlays the purple bar. The purple bar is visible only when the progress of the planned activity plans is either behind or ahead of the completed progress bar.
- Today's Pace compares a field user's current completed count against a target for today. The target is the prorated goal, which is the share of the total goal that a user working at an even pace is expected to have completed by today. The prorated goal is calculated as the number of calendar days elapsed since the plan cycle's start date, divided by a denominator, and then multiplied by the total goal. The denominator depends on whether working days calculations are turned on for activity plans:
    
    - When working days calculations are turned on, the denominator is the working days defined on the plan cycle.
    - When working days calculations are turned off, the denominator is the total number of calendar days in the plan cycle, which is the end date minus the start date, plus one. The working days value isn't used.
    
    On the Life Sciences Cloud mobile app, this metric appears as Today's Pace with Current and Target values. The web app labels the goal Activity Goal and doesn't show the current-pace value. To configure working days calculations, see [Configure Working Days Calculation for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_working_days_calculation_for_activity_plans.htm&release=264.0.0&type=5 "Define how working days are calculated for activity plans based on business hours, holidays, and Time Off Territory (TOT) events. These org-level settings define how TOT types are used for the working days calculation and ensure that they are included in the batch job used for recalculating working days.").

## Add the Activity Plan Lightning Component to the Home Page

Embed the Activity Plan Lightning component into the home page of the Life Sciences Commercial app for an at-a-glance visibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251709e172">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251709e172 ">To configure a Lightning component:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251709e172 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. On the Life Sciences Commercial home page, from the Setup menu, click **Edit Page**.
2. In the Lightning App Builder, from the Components section's Custom-Managed list, drag the Activity Plan By Product component to an appropriate spot on the home page.
3. In the Activity Plan By Product component properties, select a plan cycle type, such as AccountGoal or WeightedTerritoryGoal. The Activity Plan By Product component doesn't support product and activity filters for plan cycle weighted types.
4. To help users focus on their activity goals, select **Show the enhanced Activity Plan Progress component on the mobile’s home page**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note This option replaces the default Activity Plan By Product component with the new Activity Plan Progress widget on the Life Sciences Cloud Mobile app's home page. However, the web app's home page continues to display the default Activity Plan By Product component.
5. Save your changes.
6. Click **Activation**.
7. Click **Assign as Org Default** and select **Desktop and Phone**.
8. Click **Next**, and save your changes.