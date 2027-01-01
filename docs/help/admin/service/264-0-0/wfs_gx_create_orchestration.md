---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd0f619459c1ef193be71066d3500cc25726b0a0605d765c46cea07432690252
title: Create a Guided Experience Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_create_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 727f1d3da8879e92467d1c2463dfc94fc9ca255ab72b9558387ca7096ab001ca
description: Create an orchestration for Workforce Scheduling that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Guided Experience Orchestration

Create an orchestration for Workforce Scheduling that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27278e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27278e62 ">To create, edit, and activate flows and orchestrations:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27278e62 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, create and activate the screen flow and overview flow that the orchestration uses. See [Create a Guided Experience Screen Flow and Add Cards](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_screen_flow.htm&release=264.0.0&type=5 "A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.") and [Create a Guided Experience Overview Flow for Job Home](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_overview_flow.htm&release=264.0.0&type=5 "Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.").

Create an orchestration that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Automation window, search for GX, and then select **Guided Experience Orchestration**.
    
    You don't need to configure the Start element because the orchestration starts when a mobile worker taps a visit on the Schedule tab of the Field Service mobile app and the guided experience is assigned to the visit.
4. Add a stage. For the stage label, enter Inspection. Stage labels don't appear in the mobile app.
5. In the Inspection stage, add a step, and select **GX Interactive Step**.
6. Set these properties.
    
    - **Label:** Fire Inspection. Mobile workers see this label on Job Home.
    - **Icon:** An icon from the icon picker
    - **Action (under Select an Action to Run):** Fire Inspection Review Screen
    
    You don't need to assign the step to a user or map the step's input variables. The mobile app runs the step as the mobile worker who opens the visit.
    
    ![GX Interactive Step properties for the Fire Inspection step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_orchestration_interactive_step.png)
7. (Optional) To run a background flow when a stage starts, add a background step.
    
    1. Add a step to the stage, and select **GX Background Step**.
    2. Enter a label, and for **Action** (under **Select an Action to Run**), select an active Guided Experience background flow. For example, enter BGF Update Appointment Status to use the flow from [Create a Guided Experience Background Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_background_flow.htm&release=264.0.0&type=5 "Create a background flow for Guided Experience in Workforce Scheduling that updates records without the mobile worker's involvement. A background flow runs when its stage starts or when the mobile worker taps a Background Flow card."). The background step runs automatically when its stage starts. Mobile workers don't see background steps.
    
    ![GX Background Step properties for a Guided Experience background flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_orchestration_background_step.png)
8. (Optional) Add more steps and stages. To see how a full inspection job is organized into stages, such as pre-visit review, arrival and safety, on-site inspection, findings, and wrap-up, see [Guided Experience Example: Fire Safety Inspection](https://help.salesforce.com/s/articleView?id=service.wfs_gx_example_fire_safety_inspection.htm&release=264.0.0&type=5 "See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.").
    1. To add another screen to the same stage, add another GX Interactive Step. The mobile worker can complete the interactive steps in a stage in any order.
    2. To add work that must happen after the Inspection stage, add another stage.
    3. To branch the job based on record data, add a Decision element. Branch on values that the inspector records on the device or on data that's on the device when the job starts. Violations are created after the device syncs, so a job can't branch on them.
    4. For jobs that run offline, use **All Conditions Are Met (AND)** or **Any Condition Is Met (OR)** in each outcome.
9. To give inspectors an Overview with the cards you choose, in the toolbar, click **Job Overview**.
10. In the Job Overview window, for Overview, select your overview flow, for example **GX License Overview**. Then click **Done**.
    
    ![Job Overview window with GX License Overview selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_orchestration_job_overview.png)
11. Save the orchestration. For Label, enter Fire Safety Inspection Job. Note the API name, such as Fire\_Safety\_Inspection\_Job, which you use to assign the guided experience to a visit.
12. Activate the orchestration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note A job that has started keeps the orchestration version that it started with. New versions apply to jobs that haven't started.

You can save an orchestration before you build the flows that it references, but the orchestration shows errors until those flows exist and are active. Flow Builder doesn't catch every design problem, such as an empty stage, so test each job in the mobile app.

Next, assign the guided experience to a test visit. See [Guided Experience Assignment for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assignment.htm&release=264.0.0&type=5 "To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit.").

#### See Also

- [Build an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build.htm&type=5&language=en_US)