---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf12924a0b202b39c5a72ceafe2845daf85fac3b7a3751a03eb3fd84f2e731a
title: Set Up Guided Experience for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fdec69881266098dc15f6f300fe2293577c7bd297fbf38846bb9531499f8d46
description: Complete these tasks in order to give mobile workers, such as inspectors, a guided experience when they open a visit in the Field Service mobile app. Check requirements, prepare your org, build the flows and orchestration, and then assign and test.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up Guided Experience for Visits

Complete these tasks in order to give mobile workers, such as inspectors, a guided experience when they open a visit in the Field Service mobile app. Check requirements, prepare your org, build the flows and orchestration, and then assign and test.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Before you begin, make sure that you know how to build flows in Flow Builder and understand the basics of Flow Orchestration.

## Org Requirements

- Workforce Scheduling is set up, and field scheduling is turned on. See Set Up Workforce Scheduling and Enable Field Scheduling.
- Performance Priming is turned on. Guided Experience requires Performance Priming for the org and for each mobile worker. Performance Priming isn't on by default. If Performance Priming is off, Guided Experience doesn't run. See Set Up Performance Priming in the Field Service Mobile App for Workforce Scheduling.
- Data Capture is set up if your jobs use Data Capture Form or Data Capture Form List cards. See Capture Data by Using Forms in the Field Service Mobile App and Set Up Data Capture in the Field Service Mobile App.

## Mobile Worker Requirements

- Each mobile worker has the Field Service Mobile user license, the Workforce Scheduling permission set license, and the Workforce Scheduling permission sets for mobile workers. See Give Mobile Workers Access to the Field Service Mobile App.
- Each mobile worker has a service resource record that's linked to their user and has Read access to it. If the org-wide default for service resources is Private, share each record with the related user or create sharing rules. See Create Service Resources.
- Each mobile worker can log in to the Field Service mobile app. See Give Mobile Workers Access to the Field Service Mobile App.
- Each mobile worker has the Guided Experience permissions. See Give Mobile Workers Guided Experience Permissions in Prepare Your Org and Mobile Workers for Guided Experience.
- Mobile workers use the latest version of the Field Service mobile app on a supported platform listed in Mobile Prerequisites and Considerations for Workforce Scheduling.

## Setup Overview

Before you begin, review the requirements in this topic and the considerations and limitations for Guided Experience with visits. Then complete these tasks in order.

1. Prepare your org and mobile workers for Guided Experience.
2. Plan your guided experience Job.
3. Create a Data Retrieval Flow for a guided experience.
4. Create a Guided Experience Background Flow.
5. Create a Guided Experience screen flow and add cards. If the job uses Data Capture Form List cards, first create Form records that associate your forms with visits.
6. Create a Guided Experience Overview Flow for Job Home.
7. Create a Guided Experience Orchestration.
8. Assign the guided experience to visits.
9. Test Your Guided Experience on a Visit. After the inspector's device syncs, verify data capture results after the guided experience syncs.

For reference while you build, see [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits."), [Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5 "See which Guided Experience features and cards you can use with visits, online and offline."), and [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").

- **[Considerations and Limitations for Guided Experience with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_considerations.htm&release=264.0.0&type=5)**  
    Understand what Guided Experience supports for visits, and what it doesn't, so that you can design Workforce Scheduling jobs that work in the Field Service mobile app. This topic covers considerations and limitations for setup, building, running, offline use, and deployment.
- **[Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5)**  
    Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.
- **[Plan Your Guided Experience Job](https://help.salesforce.com/s/articleView?id=service.wfs_gx_plan_job.htm&release=264.0.0&type=5)**  
    Plan your guided experience before you open Flow Builder. Map the job, stages, steps, and cards to decide which flows to build and which visit records each card needs.
- **[Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5)**  
    Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.
- **[Create a Guided Experience Background Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_background_flow.htm&release=264.0.0&type=5)**  
    Create a background flow for Guided Experience in Workforce Scheduling that updates records without the mobile worker's involvement. A background flow runs when its stage starts or when the mobile worker taps a Background Flow card.
- **[Create a Guided Experience Screen Flow and Add Cards](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_screen_flow.htm&release=264.0.0&type=5)**  
    A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.
- **[Create a Guided Experience Overview Flow for Job Home](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_overview_flow.htm&release=264.0.0&type=5)**  
    Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.
- **[Create a Guided Experience Orchestration](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_orchestration.htm&release=264.0.0&type=5)**  
    Create an orchestration for Workforce Scheduling that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app.
- **[Guided Experience Assignment for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assignment.htm&release=264.0.0&type=5)**  
    To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit.
- **[Assign a Guided Experience to a Test Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5)**  
    To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit.
- **[Test Your Guided Experience on a Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_test_visit.htm&release=264.0.0&type=5)**  
    Test a guided experience for Workforce Scheduling on a mobile device as the mobile worker, so that you find permission, offline, and sync problems before you roll it out.
- **[Verify Data Capture Results After a Guided Experience Syncs](https://help.salesforce.com/s/articleView?id=service.wfs_gx_verify_data_capture_results.htm&release=264.0.0&type=5)**  
    After an inspector's device syncs for a guided experience in Workforce Scheduling, check that the inspector's Data Capture responses were processed into assessment records and that the right regulatory code violations were created. Fix any responses that didn't process.

#### See Also

- [Set Up Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_set_up_workforce_scheduling.htm&release=264.0.0&type=5 "Turn on Workforce Scheduling, configure how it schedules work, and build the business data that scheduling depends on.")
- [Enable Field Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_field_scheduling.htm&release=264.0.0&type=5 "Make field scheduling available across your org and set the options that shape appointments requiring worker travel to constituent locations, such as homes, businesses, or inspection sites.")
- [Set Up Performance Priming for Workforce Scheduling in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.")
- [Capture Data by Using Forms in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5 "Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.")
- [Set Up Data Capture in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_setup_discovery_framework.htm&release=264.0.0&type=5 "Build Data Capture forms from Discovery Framework assessment questions in Flow Builder. Set up the framework, create assessment questions, build forms, and prime records for offline use.")
- [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.")
- [Create Service Resources](https://help.salesforce.com/s/articleView?id=service.wfs_create_service_resources.htm&release=264.0.0&type=5 "Represent the people and assets that perform work as service resources so that you can assign service appointments to them.")
- [Mobile Prerequisites and Considerations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_overview.htm&release=264.0.0&type=5 "Engineered for the modern mobile workforce, the Field Service mobile app delivers an all-in-one, offline-first experience.")
- [Set Up the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_basics.htm&release=264.0.0&type=5 "Assign the licenses and permissions that mobile workers and contractors need to log in and get scheduled.")