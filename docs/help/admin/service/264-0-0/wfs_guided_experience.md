---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fb8736d1a19b0e5e52788b22c21eb78e6fd588ad81f9413017636196202f97a
title: Guided Experience for Workforce Scheduling Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_guided_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_guided_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 213c3d7496ff23b0114bf0801f4c51b5eee55fd8205804fcbfde2aba7aab7bb3
description: "Guide your mobile workers, such as inspectors, code enforcement officers, and caseworkers, through each visit in the Field Service mobile app. Instead of navigating complex records, they work a job: a guided, linear path with clear stages, steps, and tasks."
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience for Workforce Scheduling Visits

Guide your mobile workers, such as inspectors, code enforcement officers, and caseworkers, through each visit in the Field Service mobile app. Instead of navigating complex records, they work a job: a guided, linear path with clear stages, steps, and tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Because Guided Experience runs in the Field Service mobile app, it’s separate from the Public Sector: Inspection Management experience in the Salesforce mobile app.

Guided Experience makes field teams more efficient with a simpler experience for mobile workers. When inspection checklists are built as Data Capture forms, Guided Experience also supports consistent, repeatable inspections with versioned checklists.

In Workforce Scheduling orgs, Guided Experience is on by default but requires configuration.

Before you set up Guided Experience, make sure that you know how to build flows in Flow Builder and understand the basics of Flow Orchestration. Also make sure that your org and mobile workers meet the requirements, such as Performance Priming.

As a mobile worker progresses through a visit, they work through stages of a job. A stage has steps, and a step has tasks. The diagram shows how they fit together.

![Diagram showing a job that contains stages, stages that contain steps, and a step that contains a task.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_guided_experience_structure.png)

## Job

A job is the entire visit from start to finish. It controls the sequence of everything the mobile worker does to complete the work that the visit requires. Jobs can even handle branching logic. An orchestration can use Decision elements to choose which steps come next.

For example, depending on the visit’s data, the job can route the mobile worker to an additional stage. When that stage is complete, the job continues on its main path.

## Stages

Stages are like distinct chapters within a job. A stage consists of a group of related steps.

## Steps

A step is a unit of work inside a stage. An interactive step can be, for example, Prepare for the visit or Inspect fire suppression systems. A background step can run hidden in the background at the start of a stage to do system work, such as updating a record.

## Tasks

A task is a more specific unit of work within a step: an item on the mobile worker’s to-do list. Tasks can be purely informational, or they can be required actions that the mobile worker must complete before moving on. There can be more than one task in a step. Examples include Complete the fire inspection checklist and Ask the person in charge to acknowledge the inspection. With this structure, mobile workers always know what to do now and what's coming next.

- **[Guided Experience Example: Fire Safety Inspection](https://help.salesforce.com/s/articleView?id=service.wfs_gx_example_fire_safety_inspection.htm&release=264.0.0&type=5)**  
    See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.
- **[How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5)**  
    A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.
- **[Guided Experience Selection for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_selection.htm&release=264.0.0&type=5)**  
    When a mobile worker taps a visit, the Field Service mobile app opens the guided experience that's named in the **GX Flow Definition** field. The mobile worker's assigned resource takes precedence over the visit's service appointment.
- **[Guide Mobile Workers Through a Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_guide_mobile_workers.htm&release=264.0.0&type=5)**  
    When a mobile worker taps a visit that has a guided experience, Job Home opens with the visit's details, an optional overview, and the steps of the job. See what an inspector does at each stage of a fire safety inspection, and what happens to their responses after the device syncs.
- **[Offline Guided Experiences with Performance Priming](https://help.salesforce.com/s/articleView?id=service.wfs_gx_offline_performance_priming.htm&release=264.0.0&type=5)**  
    Keep guided experiences for Workforce Scheduling working when mobile workers have low or no connectivity so work on the visit continues without interruption. Performance Priming downloads guided experience flows and record data to the device.
- **[Set Up Guided Experience for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_set_up.htm&release=264.0.0&type=5)**  
    Complete these tasks in order to give mobile workers, such as inspectors, a guided experience when they open a visit in the Field Service mobile app. Check requirements, prepare your org, build the flows and orchestration, and then assign and test.
- **[Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.
- **[Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.
- **[Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5)**  
    See which Guided Experience features and cards you can use with visits, online and offline.