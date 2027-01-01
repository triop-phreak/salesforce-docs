---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d2a57c239e987520e1bb86c7a41f2dc96ce81c0ca911e07cfe7cade61cbdbfe
title: Manage Home Visits and Authorizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_visits_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visits_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8522eea496d0ec39c35edfad550759d69eed66d7bcb99e766efcb0523571257
description: Learn how home visits are scheduled and assigned to care resources, then learn about the prior authorization and patient eligibility verification workflows that can expedite and streamline your home visit operations.
products:
  - Health
release: "264"
---
# Manage Home Visits and Authorizations

Learn how home visits are scheduled and assigned to care resources, then learn about the prior authorization and patient eligibility verification workflows that can expedite and streamline your home visit operations.

## Visit Types

Home Health supports two types of visits:

- Start-of-care visit for an initial assessment
- Recurring visits for providing the required services

With Home Health, you can schedule the full series of recurring visits in one go. Home Health takes care of creating each individual visit and assigning the appropriate care resources while you move on to the next task.

## Visit Assignment

Home Health uses enhanced schedule optimization to ensure that care resources spend more time assisting patients and less time traveling to appointments. Home Health also automatically updates visit assignments when a care resource requests time off that conflicts with their visit assignments. To give schedulers enhanced visibility and greater control over care resource assignment, Home Health enables them to manually select the most suitable resource from a set of recommendations. Also, schedulers can reassign visits to different care resources in bulk.

## Patient Eligibility Verification

Home health helps users to expedite the scheduling of recurring visits with a simplified, time-saving solution for patient eligibility verification. When schedulers create recurring visits, Home Health’s built-in flow verifies whether the patient is eligible by checking for an active member plan and benefit coverage of type Home Health. If the patient is eligible, a message indicating the same appears. This automated background check helps schedulers to cut down on repetitive eligibility verification steps and helps them avoid any unintended manual errors during verification.

## Prior-Authorization Integration

Home Health has an optional integration with Utilization Management that can streamline your operations. You can use Utilization Management to request authorization from the payer for a patient’s home healthcare service requests. When the payer processes the request and returns the authorization data, Home Health uses the data to schedule the appropriate number of recurring visits. You can choose to indicate that authorization is required when you schedule visits. When you do so, Home Health runs checks in the background to ensure you don’t schedule more visits than are approved. Your organization can avoid unnecessary disputes and ensure compliance by using these validations, so we highly recommend that you use Home Health with Utilization Management.

- **[Schedule Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits.htm&release=264.0.0&type=5)**  
    Schedulers can schedule visits for their patients by using the New Home Visit button on the patient’s record page. You can schedule a start-of-care visit for an initial assessment, or a set of recurring visits in bulk for the service you’re providing.
- **[Schedule Dependent Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_dependent_visits.htm&release=264.0.0&type=5)**  
    Deliver timely and optimal care to your patients by staying on top of complex and dependent visits that require two care resources to cater to a patient at the same time. As a scheduler, you can use Home Health to easily create two dependent visits for a patient in a single go.
- **[Schedule Group Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_group_visits.htm&release=264.0.0&type=5)**  
    As a scheduler, you can simplify the scheduling process and provide better tracking by creating a group visit for multiple patients in nearby locations and with similar health conditions. Home Health bundles patient visits into a single group visit and assigns a single care resource to the group visit.
- **[Reschedule Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_reschedule_visits.htm&release=264.0.0&type=5)**  
    If a patient is unavailable for a visit, you can reschedule that visit from their patient record page.
- **[Reschedule Subsequent Recurring Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_reschedule_subsequent_visits.htm&release=264.0.0&type=5)**  
    As a scheduler, you can reschedule a series of upcoming recurring visits in one go, depending on a patient’s availability and preferences. Home Health’s support for rescheduling a series of subsequent visits helps you increase operational efficiencies and reduce the administrative delays that arise when you manually reschedule each visit one at a time.
- **[Reassign Visits to Another Care Resource with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_reassignment.htm&release=264.0.0&type=5)**  
    If a care resource assigned to one or more visits asks for a change in assignments, you can reassign those visits to another care resource from their record page. For the reassignment, you can either manually select the new care resource to assign the visits to, or you can let Home Health automatically assign the visits to a new care resource.
- **[Perform Visits in the Field with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_perform_visits.htm&release=264.0.0&type=5)**  
    Care resources can perform home visits in the field using Home Health in the Field Service mobile app. You can see what visits you’re scheduled for, get directions to the visit location, and see the lists of tasks you have to complete for the visit. And if you have the right permissions, you can even see the patient’s clinical data.
- **[Complete Assessments During Home Healthcare Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments.htm&release=264.0.0&type=5)**  
    As a clinician, you can gather patient responses for home healthcare assessments while performing home visits. Use the Field Service mobile app to complete assessments in both online and offline mode. You can also save assessments for later and resume them across devices. You can gather responses for multiple assessments at the same time with the help of Home Health's capability to autosave assessments. Save time, ensure uninterrupted care, and capture critical data even in low or no-connectivity environments.
- **[Complete Assessments with Ambient Listening](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments_ambient_listening.htm&release=264.0.0&type=5)**  
    As a clinician, use the ambient listening capability in your Salesforce Field Service app to eliminate manual data entry when completing home healthcare assessments. Speak naturally with your patient while the AI automatically transcribes the conversation and populates the relevant assessment fields. Review the autofilled suggestions carefully to validate the clinical data before final submission. Leverage intuitive, per-field prompts to resolve any information conflicts manually and maintain complete control over the patient record.
- **[Refresh Home Visit Counts](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_refresh_visit_count.htm&release=264.0.0&type=5)**  
    As a scheduler, get an accurate and up-to-date visit count for a care service visit plan associated with a patient. Home Health’s Update Care Visit Count flow works in the background and automates the calculation of assigned, unassigned, completed, and created visit counts. This built-in flow with its business rules and logic helps you speed up process management, save time, and reduce administrative errors.
- **[Broadcast Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_broadcast_visits.htm&release=264.0.0&type=5)**  
    As a scheduler, you can handle the ever-increasing demand for care resources by broadcasting home visits to resources in multiple service regions. Broadcasting helps you save time, enhance operational efficiency, and ensure patients receive timely care. To help you get a broader reach, you can broadcast up to 50 home visits to three service regions at a time.
- **[Accept Broadcasted Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_accept_broadcasted_visits.htm&release=264.0.0&type=5)**  
    As a care resource, use your Field Service Mobile app to see a list of visits your scheduler broadcasted. Review the visit details and accept them if your schedule permits. When you accept a broadcasted visit, you play a key role in preventing no-shows and ensuring patients receive timely care.
- **[Cancel Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_cancel_visits.htm&release=264.0.0&type=5)**  
    Visit cancellations are unavoidable. That’s why Home Health provides a quick and flexible cancellation process to save time, minimize manual errors, and promote efficient resource utilization. As a scheduler, you can cancel a single visit or multiple upcoming recurring visits in one go if your care resources or patients can’t make it to their appointments on the scheduled date.
- **[Review Home Visits with Calendar and List Views](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_calendar_list_view.htm&release=264.0.0&type=5)**  
    As a scheduler, use the Home Health Visits Lightning component to switch easily between the default calendar view and the list view. Navigate schedules efficiently and review immediate and long-term care visits easily. In the calendar view, you can quickly identify visits of different status based on color coding and instantly toggle between the day, week, 15 day, month, and year layouts. You can also manage critical updates directly from the calendar interface, such as verifying visits, filtering them, and dragging them to reschedule in supported calendar views.