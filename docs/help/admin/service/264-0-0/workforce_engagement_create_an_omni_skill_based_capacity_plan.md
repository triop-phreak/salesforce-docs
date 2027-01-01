---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea4ba00bf6d065297bcc8aeaba5a6e962f2ecdac6b29838e8d64a1df0daca4be
title: Create an Omni Skill-Based Capacity Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_an_omni_skill_based_capacity_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_an_omni_skill_based_capacity_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ee2a8056eeb975a57b48a5a55a73b42873d5c99e58abe6a37b8dec58d792bd
description: Map skill groups to job profiles on-the-fly during plan creation to estimate coverage requirements across multiple channels.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create an Omni Skill-Based Capacity Plan

Map skill groups to job profiles on-the-fly during plan creation to estimate coverage requirements across multiple channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99247e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99247e69 ">To create omini skill based capacity plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99247e69 ">Workforce Engagement Planner</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open **Capacity Plans**, then click **New**.
2. Configure plan details:
    
    - Name: Enter a plan name.
    - Description: Add optional context.
    - Forecast Record: Select the target intelligent forecast.
    - Capacity Plan Start Date: Select the plan start date.
    - Weeks: Select the duration in weeks.
3. Click **Next**.
4. On the Select Skill Groups and Job Profiles screen, configure skill mappings and target service levels:
    
    - Select a Job Profile for each Skill Group row.
    - Enter the Service Level % (SLA) target percentage.
    - Enter the SLA target Time duration and select Minutes or Hours.
    - (Optional) Select multiple rows and click Apply to all selected to bulk-populate SLA targets across rows.
5. Click **Next**.
6. On the Define Work Units and Priority screen, set channel capacity parameters:
    
    - Maximum Work Units: Enter the total capacity limit per job profile.
    - Work Units per Channel: Distribute maximum units across channels, assign channel Priority, and toggle Sync for live vs. asynchronous channels.
7. Click **Next** to run background validation checks.
8. Click **Finish**. The plan generates successfully and displays a status of Completed.