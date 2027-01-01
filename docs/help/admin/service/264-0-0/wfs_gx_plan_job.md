---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c2a535ee059f475b25a3e531e42f6d5282de49b4b735200217da3a05f19c04
title: Plan Your Guided Experience Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_plan_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_plan_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f7bcd4f7b2707ad3afd978adf849247ed3804bf26d2df52919ccfa9f468ffd
description: Plan your guided experience before you open Flow Builder. Map the job, stages, steps, and cards to decide which flows to build and which visit records each card needs.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Plan Your Guided Experience Job

Plan your guided experience before you open Flow Builder. Map the job, stages, steps, and cards to decide which flows to build and which visit records each card needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

A guided experience for a visit starts from the visit's service appointment. For how the visit, service appointment, work order, and parent record fit together, see [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit."). Each part of a job maps to something that you build in Flow Builder.

 
| Job Part | What You Build |
| --- | --- |
| Job | A Guided Experience orchestration |
| Stage | A stage in the orchestration |
| Step | A GX Interactive Step (work that the mobile worker completes) or a GX Background Step (work that the system completes) |
| Task | A card on the screen of an interactive step |

For a multi-stage example of a fire safety inspection of a licensed business, see [Guided Experience Example: Fire Safety Inspection](https://help.salesforce.com/s/articleView?id=service.wfs_gx_example_fire_safety_inspection.htm&release=264.0.0&type=5 "See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.").

## Guided Experience Flow Types

Use these flows to set up Guided Experience.

  
| Flow Type (New Automation Label) | What It Does | Where You Use It |
| --- | --- | --- |
| Guided Experience Data Retrieval Flow | Fetches the records that a card displays. It's read-only and runs in the background every time its screen is shown or refreshed. For a visit, it starts from the visit's service appointment. | On a card's Event tab |
| Guided Experience Background Flow | Creates, updates, or deletes records without the mobile worker's involvement. | As the action of a GX Background Step, or on a Background Flow card |
| Guided Experience Screen Flow | Defines the single screen of cards that a mobile worker sees for one interactive step. | As the action of a GX Interactive Step |
| Guided Experience Overview Flow | Defines the summary cards on Job Home. One overview flow can serve many jobs. | In the orchestration's Job Overview setting |
| Guided Experience Orchestration Flow | Defines the job: its stages, steps, and branching. | Assigned in the GX Flow Definition field on the service appointment that Workforce Scheduling creates for the visit, or on a mobile worker's assigned resource |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Inspection checklists aren't a Guided Experience flow type. You build them as Data Capture forms and open them with a Data Capture Form card on a screen flow.

![New Automation window showing the Guided Experience Background Flow, Data Retrieval Flow, Screen Flow, Orchestration, and Overview Flow types.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_flow_types.png)

Steps and cards accept only active flows, so build and activate each flow before the flows that use it.

## Planning Checklist

Work through these items before you build any flows. For each step, write down the stage, what the mobile worker does or answers, which record each card reads, what access the mobile worker needs, whether the record must be available offline, and what result you expect.

- Outline the job, stages, steps, and tasks. Stages run in order. When a stage starts, all of its steps start. A stage can contain several interactive steps, and the mobile worker completes them in any order. The next stage starts when every step in the current stage is complete.
- Sketch each screen. Each interactive step shows one screen of cards. Decide which cards appear, in what order, and which cards are required. Only a card's Required setting keeps the mobile worker from moving on. We recommend about six cards per screen. To check which cards work with visits, see [Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5 "See which Guided Experience features and cards you can use with visits, online and offline.").
- List a data retrieval flow for each card that shows record data. A card's data retrieval flow runs every time its screen is shown or refreshed. A card can't use the output of another card's data retrieval flow. For a visit, each data retrieval flow starts from the visit's service appointment. See [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.").
- List background flows for work that the mobile worker doesn't see, such as record updates. A guided experience doesn't change a visit's status. See [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.").
- Decide whether Job Home needs a custom overview. Overview cards are informational only. To give inspectors an Overview with the cards you choose, create a custom overview flow and select it in the orchestration's Job Overview setting. See [Create a Guided Experience Overview Flow for Job Home](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_overview_flow.htm&release=264.0.0&type=5 "Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.").
- Decide how to assign the guided experience job. You assign a job on the service appointment that Workforce Scheduling creates for the visit, or on a specific mobile worker's assigned resource, so the job runs for the mobile worker who opens the visit. See [Guided Experience Assignment for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assignment.htm&release=264.0.0&type=5 "To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit.").
- Plan offline data. List every record that the cards and flows read, including the visit's service appointment, visit, parent record, and account. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
- Plan around what the mobile worker records. If the job branches or changes status based on inspection results, base it on information that the mobile worker records during the job. Violations and assessment records are created after the device syncs and the responses are processed, so a job can't use them. Data Capture Form cards don't return outputs to the orchestration.
- List the Data Capture forms that each step needs. Build and activate each Data Capture flow before you add it to a card. See [Build Data Capture Forms with Question Sets](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_build_forms.htm&release=264.0.0&type=5 "Create forms with the Data Capture Flow process type in Flow Builder. Add assessment questions, organize them into sets and categories, set properties and conditional logic, and preview questions without leaving Flow Builder.").

## Examples Used in This Guide

The build tasks in this guide use this example. For the full inspection job, see [Guided Experience Example: Fire Safety Inspection](https://help.salesforce.com/s/articleView?id=service.wfs_gx_example_fire_safety_inspection.htm&release=264.0.0&type=5 "See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.").

 
| Job Part | Example |
| --- | --- |
| Job | Fire Safety Inspection Job (Guided Experience orchestration) |
| Stage | Inspection |
| Interactive step | Fire Inspection. Its screen flow, Fire Inspection Review Screen, has three cards: Business Details (Record Details), Prior Inspection Reports (Related List of Attachments), and Fire Inspection Checklist (Data Capture Form). |
| Data retrieval flow | DRF Get Visit and Account. Returns the visit and its account for the cards. |
| Overview flow | GX License Overview. Shows the business and the inspection site on Job Home. |

## Design Best Practices

- **Put an interactive step in the first stage.** If the first stage contains only background steps, the mobile worker doesn't see errors from those steps.
- **Pass record IDs rather than whole records between steps.** Keep the data that a job carries from step to step small.
- **Use simple condition logic in Decision elements for jobs that run offline.** Use All Conditions Are Met (AND) or Any Condition Is Met (OR).
- **Start from the visit's service appointment, and get related records through the visit.** For visits, the data retrieval flow starts from the visit's service appointment, which Workforce Scheduling links to the visit. The service appointment's Parent Record field points to the work order that Workforce Scheduling creates for the visit, not to the visit. Get the visit's parent record and related records from the visit.
- **Start small.** Build one common inspection type, test it with a small group of inspectors, and then expand. Because you assign a guided experience on each visit's service appointment or on a mobile worker's assigned resource, assignment controls your rollout.

Next, start building with [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.").

#### See Also

- [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US)
- [About Flow Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_about.htm&type=5&language=en_US)
- [Get Started with Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started.htm&type=5&language=en_US)
- [Building Blocks of Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_building_blocks.htm&type=5&language=en_US)
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")
- [Capture Data by Using Forms in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5 "Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.")