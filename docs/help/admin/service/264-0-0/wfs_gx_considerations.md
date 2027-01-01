---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6378c4ea1775ed6b43239f0758817cbb0d4d2f640fef42b20f2a9b1e63c12499
title: Considerations and Limitations for Guided Experience with Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 485951e49b94490e1951f37a6ba18d6b1e61bc881c29500155698ba264013de9
description: Understand what Guided Experience supports for visits, and what it doesn't, so that you can design Workforce Scheduling jobs that work in the Field Service mobile app. This topic covers considerations and limitations for setup, building, running, offline use, and deployment.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Considerations and Limitations for Guided Experience with Visits

Understand what Guided Experience supports for visits, and what it doesn't, so that you can design Workforce Scheduling jobs that work in the Field Service mobile app. This topic covers considerations and limitations for setup, building, running, offline use, and deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Org and User Setup

- Guided Experience is on by default in Workforce Scheduling orgs.
- Guided Experience is supported in Government Cloud orgs. The Service Document card is the exception: service documents aren't supported in Government Cloud orgs.
- Guided Experience requires Performance Priming for the org and for each mobile worker, and it isn't on by default. See [Set Up Performance Priming in the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.").
- Mobile workers need user permissions and app permissions. Without them, the app opens the visit's **Details** and **Related** tabs instead of Job Home.
    - User permissions: the Give users access to run Guided Experience orchestrations permission and Read access to the **GX Flow Definition** field.
    - App permissions: the Access Orchestration Objects and Run Flows app permissions, through a permission set with no license.
- Mobile workers who complete Data Capture Form cards also need Manage Flow and the Data Capture permissions. See Assign Data Capture Permissions to Mobile Workers and the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
- Users and automation that save visit appointments that have a guided experience assigned need access to Guided Experience orchestrations.
- A default guided experience for all visits isn't supported. Visits with no guided experience open their **Details** and **Related** tabs.

## Building Guided Experiences

- Every orchestration needs at least one GX Interactive Step. Orchestrations without interactive steps aren't supported. Put an interactive step in the first stage.
- A Guided Experience screen flow has exactly one Screen element with at least one card. An overview flow has exactly one Screen element.
- Screen header, footer, and screen actions aren't supported. Standard screen components and Get Records aren't supported in screen flows.
- Component visibility settings appear in Flow Builder for Guided Experience screen flows and overview flows, but the Field Service mobile app doesn't support them.
- Only a card's Required setting keeps the mobile worker from completing a step. A screen that has only optional cards can be skipped.
- Each card uses its own data retrieval flow. A card can't use the output of another card's data retrieval flow.
- For card-specific limitations, such as cards that don't return outputs, see [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits."). For which cards and Job Home features work with visits online and offline, see [Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5 "See which Guided Experience features and cards you can use with visits, online and offline.").
- Flow Builder doesn't catch every design problem, such as an empty stage. Flow Builder's debugger can't run a Guided Experience end to end. Test each job on a mobile device.

## Running Guided Experiences

- Stages run in order. A stage is complete when all of its steps are complete, and then the next stage starts.
- All steps in a stage start at the same time. The mobile worker completes interactive steps in a stage in any order. Steps in the same stage can't depend on each other's outputs. Take step inputs only from earlier stages. Flow Builder lets you select a same-stage step's output, so catch these problems in testing.
- The orchestration runs as the mobile worker. Make sure that mobile workers have Read access to Contact fields and to the other records that the job uses through their permission sets. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
- Background flows don't roll back. If a background flow fails, changes made before the failure stay. Because a failed flow can run again, design every flow so that running it more than once gives the same result.
- Background flows keep running after the mobile worker navigates to another screen. There's no time limit and no message for a long-running background flow.
- A job that has started keeps the orchestration version that it started with. New versions apply to jobs that haven't started.
- Stages move forward only. Completed steps are read-only.
- A mobile worker can't hand an unfinished job to another mobile worker.
- Completing a job doesn't change the visit's status. A visit's status follows its service appointment's status, and you can't edit a visit's status directly. Mobile workers change the visit's status from the actions menu on the Schedule tab.
- Mobile workers can always leave a guided experience job and see the standard record details. You can't hide this option.
- Links that open a visit record open the visit's details, not its guided experience.

## Visits and Workforce Scheduling

- Guided Experience is available for visits. It isn't supported for interactions. Interactions appear on the Schedule tab so that mobile workers see their whole day, but they aren't worked in the Field Service mobile app because they don't represent field work.
- Service crews aren't available with Workforce Scheduling.
- Work plans aren't supported in Workforce Scheduling orgs.
- Service appointment bundling isn't supported for visits or interactions or for service appointments that have a visit or interaction context record.
- Pre-Work Brief requires additional licensing and isn't available to all customers. The Pre-Work Brief template is available for Licensing, Permitting, and Inspections use cases only, with Business License as the assumed visit parent. See Field Service Mobile App Limitations for Workforce Scheduling.
- Changes made through the API or a record page bypass scheduling logic. To keep schedules consistent, make scheduling changes with the scheduling flows.
- Generating PDFs for completed Data Capture forms is available only in Unlimited Edition. PDFs are generated server-side and can't be generated offline. See [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5 "Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.").

## Offline Use

- Guided Experience flows are primed for offline use automatically. Record data comes from your Performance Priming briefcases and Briefcase Builder rules.
- Records created during the job aren't brought to the device automatically. Files aren't available offline.
- Data Capture create, update, and delete operations run only while the mobile worker is online. Violations are created after the device syncs and the responses are processed. See [Offline Guided Experiences with Performance Priming](https://help.salesforce.com/s/articleView?id=service.wfs_gx_offline_performance_priming.htm&release=264.0.0&type=5 "Keep guided experiences for Workforce Scheduling working when mobile workers have low or no connectivity so work on the visit continues without interruption. Performance Priming downloads guided experience flows and record data to the device."). See also the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
- Guided Experience doesn't prime the data for Contact, Data Capture Form List, and Related List of Attachments cards. Plan for these cards to use records from your briefcases or to work online.
- Some cards don't work offline. See [Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5 "See which Guided Experience features and cards you can use with visits, online and offline.") and [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.").

## Considerations for Deploying Guided Experience

- Deploy the whole job together. Include the orchestration; its screen, overview, data retrieval, and background flows; its Data Capture flows; and every Lightning web component, quick action, field, and permission set that it uses. A card whose component is missing in the target org doesn't work.
- Activate flows in dependency order. Flows deploy as inactive by default. Activate data retrieval flows first, then background flows, screen flows, overview flows, and the orchestration last. In production orgs, the Deploy processes and flows as active setting applies only to processes and autolaunched flows and requires flow test coverage, so activate the other Guided Experience flows manually.
- Activate the orchestration before the assignment flow. Activate the Guided Experience orchestration before you activate any record-triggered flow that assigns it. If the orchestration isn't active, the visit's service appointment can't be saved.
- Repeat org setup in each org. Flow metadata doesn't carry the Performance Priming setting in Mobile Configuration, permission set assignments, field-level security, page layouts, or briefcases. In each org, also check these Workforce Scheduling items:
    - Workforce Scheduling and Field Service Mobile permission sets for mobile workers
    - Data Capture permission set
    - Form records that associate forms with visits
    - The briefcase that primes regulatory codes
    - The service appointment status categories that share appointments with assigned resources
- Use portable assignment. GX Flow Definition stores an orchestration record ID, which is different in each org. Reassign any guided experiences that you assigned manually to visits' service appointments in the target org. The overview selection is stored by the overview flow's API name, so keep overview flow API names the same across orgs.
- Plan for version lock. A job that has started keeps the version that it started with. New versions apply to jobs that haven't started. Publish changes when jobs aren't in progress. Keep API names the same unless you intend to restart jobs, because assigning a different orchestration to a started job loses the mobile worker's progress.

Next, [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

#### See Also

- [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")
- [Offline Priming FAQ for Workforce Scheduling in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_offline_priming_faq.htm&release=264.0.0&type=5 "Find answers to common questions about offline priming for the Field Service mobile app.")
- [Work with Performance Priming in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_work_with_performance_priming.htm&release=264.0.0&type=5 "Equip your workforce with the Field Service mobile app's offline capability so that they can complete tasks regardless of network availability.")
- [Considerations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_considerations.htm&release=264.0.0&type=5 "Review the considerations, supported scheduling methods, and appointment types that shape what you can schedule in Workforce Scheduling.")