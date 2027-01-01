---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b89787a5c6118585558347b755622dee0736ef9f9cdb4a8557afe6762c5133c
title: Manage Care Barriers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_barriers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_barriers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3e5463c4b2a45f88edc958b53cf1a96c3edd729552ff6e60c85ad0b2a2afb2a
description: Add information to care plans about the obstacles that prevent participants from meeting their goals and using their benefits.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Manage Care Barriers

Add information to care plans about the obstacles that prevent participants from meeting their goals and using their benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4263e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4263e61 ">To access care plans, care barriers, care barrier types, and care plan
              details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4263e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Even with the best intentions, events and circumstances can prevent individuals from using their assigned benefits and accomplishing their goals. For example, lack of transportation or childcare, unplanned work shifts, injury, and illness can all block people from attending counseling sessions, mentoring sessions, and job-training programs.

Define the types of care barriers that represent these and other categories of obstacles, and create care barriers to capture the details of specific obstacles or circumstances that affect a care plan participant. Then, relate a care barrier to an individual’s care plan by using a care plan detail record, or to their goal assignment by using a goal assignment detail record. As needed, adjust benefits or assign new or different benefits to the individual as needed to accommodate their barrier to care.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note Care barriers can be used with code sets and code set bundles, which store standardized codes used by healthcare providers. See [Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.code_sets_and_code_set_bundles.htm&type=5&language=en_US).

## Create Care Barrier Types

Define categories for common obstacles or circumstances that make it difficult for individuals to achieve their goals or desired outcomes.

1. From the App Launcher, find and select **Care Barrier Types**.
2. Click **New**.
3. Enter a name for the barrier type.
    
    For example, enter Transportation, Childcare, or Work Schedule.
4. Select **Active**.
5. If the care barrier type is related to a code set, select a code type and a code.
6. Save your changes, or save them and create additional care barrier types.

## Create Care Barriers for Care Plan Participants

Define a specific care barrier for a care plan participant.

1. From the App Launcher, find and select **Care Barriers**.
2. Click **New**.
3. Select a care barrier type.
    
    For example, select **Transportation**.
4. In Name, briefly describe the specific barrier for the individual. For example, enter Car Breakdown.
5. In Patient, search for and select the account for the affected care plan participant.
6. Select a status.
7. Select **Active**.
8. If needed, enter a description, and specify the duration of the barrier by selecting the Effective From and Effective To dates.
9. If needed, search for and select the case related to the individual’s care plan.
10. Save your changes.

## Add Care Barriers to Care Plans

To track someone’s care barriers in a care plan, add the barrier to their care plan details.

1. From the App Launcher, find and select **Care Plan Details**.
2. Click **New**.
3. Search for and select the care plan that you want to relate to the care barrier.
4. In Detail Record, select **Care Barrier**, and then search for and select a record to look up to.
5. If the care barrier type is related to a code set, in Detail Code, select a code set or code set bundle, and then search for and select the code record.
6. Select a detail type and problem priority.
7. If you're tracking multiple care barriers on the care plan and they have dependencies, enter a sequence number.
8. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note You can also identify care barriers in action plan templates. When you create the template, select **Industries** as the action plan type, and select **Care Barriers** as the target object. See [Create Care Plan Tasks](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_tasks.htm&release=264.0.0&type=5 "Keep staff members and the individuals that you support accountable and on track by adding tasks to the benefits and goals in a care plan.").

## Add Care Barriers to Goal Assignments

To track someone’s care barriers as they relate to their goals, add the barrier to their goal assignment details.

1. From the App Launcher, find and select **Goal Assignment Details**.
2. Click **New**.
3. Search for and select the goal assignment that you want to relate to the care barrier.
4. In Detail Record, search for and select a care barrier record.
5. If the care barrier type is related to a code set, in Detail Code, select a code set or code set bundle, and then search for and select the code record.
6. Save your changes.