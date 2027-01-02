---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a57f97946677a5480f9bb789e37bb6b513652c680f21f7b73bcf3e07769849f
title: Flow for Health Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-cloud-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-cloud-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ede178b8a2547f8c7291394986670e2ca2b2f0ca9fc5995d19a4083a14026aa3
products:
  - Health
---

# Flow for Health Cloud

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

**See Also**  


-   [*Metadata API Developer Guide*: Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

## FlowActionCall

Health Cloud exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Health Cloud include:

    -   `agentSchedManualVisits`—Schedule start of care and recurring home healthcare visits manually for a clinical service request.
    -   `appointment`—Create or book a new appointment.
    -   `checkHcEhrSummaryEnabled`—Check whether the setting to integrate external EHR data into patient summaries is enabled. This value is available in API version 69.0 and later.
    -   `createContentDocument`—Create a PDF content document from a title and body, save it in the running user's personal library, and return the content document ID. This value is available in API version 66.0 and later.
    -   `createQuoteForHomeVisits`—Create a quote for patient home visits based on the specified visit details.
    -   `createReferral`—Create a patient referral record.
    -   `createTemplateOfServiceAppt`—Create a template service appointment with a status of Cancelled to manually schedule home visits.
    -   `createTmplMnlSchdRcrVst`—Create template service appointments for manually scheduled start of care and recurring home visits. This value is available in API version 69.0 and later.
    -   `convertRecord`— Convert leads to patient records within Health Cloud by setting up a simple conversion process.
    -   `getCareRsrceForMnlHmVstSchd`—Recommend care resources and time slots for template service appointments when manually scheduling start of care or recurring home visits. This value is available in API version 69.0 and later.
    -   `getResources`—Search for available resources, such as healthcare providers or medical assets, based on specified search criteria..
    -   `getResourcesForMnlScheduling`—Get recommended resources that can be used when you manually schedule a start of care visit or recurring visits.
    -   `getTranscriptForConversation`—Gets the transcript for a specified conversation record such as voice call, messaging session, or chat transcript. This value is available in API version 64.0 and later.
    -   `handleResourceAbsence`—Remove a service resource’s visit assignments for a specified period and optionally update the status of the affected visits to a specified value.
    -   `invokeGenericFHIR`—Invoke an external service by including the provided payload as the request body and return the response received from the external service.
    -   `manageAppointment`—Reschedule an existing appointment for a patient to a new date and time and keep the other appointment details unchanged.
    -   `parseDischargePatientSum`—Parse a validated post-discharge patient summary and return the summary, the lists of medications and appointments, and the confidence score.
    -   `previewRecurringHomeVisits`—Calculate the number of service appointments that a set of proposed recurring home visits would create without scheduling the visits. This value is available in API version 68.0 and later.
    -   `processReceivedDocument`—Create a record with the processed results of a received document.
    -   `scheduleHomeVisitManually`—Create start of care or recurring home healthcare visits and assign care resources that are manually selected by the scheduler to the visits.
    -   `scheduleHomeVisit`—Schedule a home visit for the patient to assess the condition before scheduling the recurring visits for the patient care.
    -   `scheduleRecurringHomeVisit`—Create a set of recurring home healthcare visits and assign service resources to them based on the specified scheduling policy.
    -   `updateMissingReferralInfo`—Save missing information collected from a patient or provider for a referral on its linked record, such as a member plan. This value is available in API version 69.0 and later.
    -   `validateDischargePatientSum`—Check whether a Generate Post-Discharge Summary result includes the summary, medication and appointment lists, and a confidence score in the required format.
    -   `verifyNppesProvider`—Verify a provider by National Provider Identifier, or search the NPPES registry by name, organization, specialty, or location. This value is available in API version 69.0 and later.

