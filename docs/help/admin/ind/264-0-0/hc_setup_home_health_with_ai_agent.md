---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e625481506c083ae10de921ce7b58a725535044c55082ffe16f626443453cdd2
title: Set Up Home Health with AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_home_health_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62b20be37ab4a9da8ac12853e8d26fef9b40d5aca03722eebbbcc0cc9de41b7
description: Use an AI coding assistant to enable Home Health, configure care delivery and visit automation, and prepare the app, mobile access, and patient portal.
products:
  - Health
release: "264"
---
# Set Up Home Health with AI Agent

Use an AI coding assistant to enable Home Health, configure care delivery and visit automation, and prepare the app, mobile access, and patient portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56432e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56432e66 ">To set up Home Health with an AI assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56432e66 ">Salesforce admin access to the target org</td>

          </tr>
        </tbody>
      </table>

For required products, licenses, and permissions, see [Requirements](https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_skills.htm&release=264.0.0&type=5 "Prepare a Salesforce org to coordinate care delivered in patients' homes through a conversation with an AI coding assistant. Describe your business needs, and the assistant selects the recipes that check prerequisites, enable Home Health, and prepare experiences for care teams and patients.").

Before you begin, gather the information for your care resources, operating hours, time slots, service territories, work types, skills, and service report templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This workflow starts with Home Health turned off. It doesn't fully support orgs that already have Home Health or Field Service configured. Person Accounts must already be enabled, and that setting can't be turned off.

Ask the assistant to set up Home Health in the connected org. You can skip a step and return to it later. The workflow detects existing metadata so it doesn't repeat completed steps.

1. Verify that the org is ready, and then enable Home Health and the Field Service capabilities it depends on.
    
    This step establishes the platform the rest of the setup builds on.
    
    1. Verify prerequisites.
        
        Confirm that Health Cloud is installed, the Home Health add-on license is active, and the org meets the start-state requirements.
    2. Enable Home Health.
    3. Configure Field Service settings for scheduling optimization, the work order lifecycle, service appointment settings, and mobile app settings.
    4. Enable Enhanced Scheduling and Optimization.
2. Configure the licenses, terminology, record types, scheduling policies, care resources, work types, skills, and service report templates that your company needs for daily Home Health operations.
    1. Assign Home Health licenses and the required permission sets to care coordinators, schedulers, field clinicians, and Salesforce admins.
    2. Optionally, update object labels to use Home Health terminology.
        
        - Change **Work Order** to **Home Care Service**.
        - Change **Service Appointment** to **Home Visit**.
        - Change **Service Resource** to **Care Resource**.
    3. On the Work Order object, create a record type named **Home Health Visit**, and assign it to the appropriate profiles.
    4. Turn on the default scheduling policy.
    5. Create an appointment bundling policy for group visits.
    6. Create the service resources, operating hours, time slots, service territories, and service territory members.
        
        Enter the required information or upload it.
    7. Define the work types and skills, and assign the skills to service resources.
        
        Enter the required information or upload it.
    8. Create the service report templates.
        
        Enter the required information or upload it.
3. Manually configure the recurring scheduling and visit-management workflows.
    
    These workflows schedule and assign visits. The assistant doesn't complete this step for you.
    
    1. Configure the nightly recurrence job to auto-schedule visits and assign resources, for example, daily at 2:00 AM.
    2. Clone and activate the visit-management flows for resource absence, electronic visit verification, home visit dependency, and reschedule.
    3. Create custom notifications, such as a notification for visit status.
4. Make Home Health usable for care providers and patients in the app, on mobile devices, and in the patient portal.
    1. Configure the Home Health app.
        
        Set it as a default app, add it to the App Launcher, and assign it to the relevant profiles.
    2. Set up mobile access for field clinicians.
        
        Add the **Patient Details** and **Accept Visit** quick actions. Then configure the **Broadcast Visits** tab, offline access with Briefcase, object permissions, and notifications.
    3. Configure the patient portal.
        
        Create and publish an Experience Cloud site. Add the patient visits component, and then activate the schedule and reschedule visit flows. Patients can then view, schedule, and reschedule their own visits.
5. Set up cost tracking for visits and services, and optionally add Agentforce for care coordination.
    1. Configure budget management.
        
        Enable Context Service and create a context definition. You can enable Salesforce Pricing and Revenue Lifecycle Management, create the pricing procedure, set up product catalogs and product record types, map products to work types, and create the budget document template.
    2. Optionally, set up Agentforce for Home Health.
        
        Enable Service Cloud Voice, create the contact center and agent, add Home Health topics and a data library for service recommendations, and set agent action permissions. This step requires Agentforce and Data Cloud licenses.

When these steps are complete, the org has the core foundation needed to manage Home Health operations: scheduling, automation, mobile access, the patient portal, budget management, and, optionally, Agentforce.