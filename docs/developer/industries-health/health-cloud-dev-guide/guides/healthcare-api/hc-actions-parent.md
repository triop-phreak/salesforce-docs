---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4d057fe85c6623bbf8959a2ba9cbccb8c5610a000895a7d26189bc74535d231
title: Health Cloud Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb0eb1e95023d1f1306b17dd708fb312187fb9f4075419109e3a93ed963966b2
products:
  - Health
---

# Health Cloud Standard Invocable Actions

Manage healthcare facilities using invocable actions. For more information on standard invocable actions, see **[REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)** and **[Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)**.

-   **[Book Appointment Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-book-appointment.md)**  


    Create or book a new appointment.

-   **[Cancel Appointment Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-cancel-appointment.md)**  


    Cancel an existing appointment.

-   **[Create Content Document Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-content-document.md)**  


    Creates a content document to store a payload and returns the ID of the content document created.
-   **[Check EHR Data Integration Enabled Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-check-ehr-data-integration-enabled.md)**  


    Checks whether the setting to integrate external EHR data into patient summaries is enabled.

-   **[Create Referral Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-create-referral.md)**  


    Create a patient referral record. A patient referral consists of multiple objects, such as an account, clinical service request, and clinical service request detail.

-   **[Create Quote for Home Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-quote-for-home-visits.md)**  


    Create a quote for patient home visits based on the specified visit details. 

-   **[Create Template of Service Appointment Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-template-appointment-service.md)**  


    Create a service appointment record of Cancelled status that's used as a template for creating the actual service appointment record while scheduling home visits manually. 

-   **[Create Templates for Manually Scheduled Recurring Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-templates-manual-recurring-visits.md)**  


    Creates the templates of service appointments for manually scheduled recurring home visits.

-   **[Get Data Using Context Definition Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-data-using-context-definition.md)**  


    Get data from a context service using a context definition and the associated context mapping.

-   **[Get Resources Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-resources.md)**  


    Search for available resources, such as healthcare providers or medical assets, based on specified search criteria.

-   **[Get Resources for Manual Scheduling Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-resources-manual-scheduling.md)**  


    Recommend resources to use when you manually schedule a start of care visit or recurring visits.

-   **[Get Care Resources for Manual Home Visit Scheduling Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-care-resources-manual-home-visit-scheduling.md)**  


    Recommends care resources for template of service appointments when manually scheduling start of care or recurring home visits.

-   **[Get Slots Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-slots.md)**  


    Retrieve available appointment slots for one or more resources.

-   **[Get Appointment Slots Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-get-appointment-slots.md)**  


    Get available appointment slots for healthcare providers or assets based on specified criteria. Calls the Get Appointment Slots Connect API.

-   **[Get Transcript from Conversation Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-transcript-for-conversation.md)**  


    Gets the transcript for a specified conversation record such as voice call, messaging session, or chat transcript.

-   **[Handle Resource Absence Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-handle-resource-absence.md)**  


    Remove a service resource’s visit assignments for a specified period and optionally update the status of the affected visits to a specified value.

-   **[Process Received Document Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-process-received-document.md)**  


    Create a record with the processed results of the specified received document.

-   **[Parse Eligibility and Benefit Verification (EBV) FHIR Response Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parse-ebv-fhir-response.md)**  


    Parses the first FHIR coverage eligibility response call and creates coverage benefit records.

-   **[Build Eligibility and Benefit Verification (EBV) Request Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-build-ebv-request.md)**  


    Builds the request payload to initiate the eligibility and benefits verification process.

-   **[Parse Eligibility and Benefit Verification (EBV) Response Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parse-ebv-response.md)**  


    Parses the Call 2 (isPriorAuthRequired) JSON response from the eligibility and benefits clearinghouse and extracts the taskId to use for callback correlation.

-   **[Parse Conversation Response Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parse-conversation-response.md)**  


    Parses the JSON response from the Parse Conversation Inquiries prompt template from a contact center conversation transcript into a conversation summary, a resolution status, extracted inquiries, and an inquiry count.

-   **[Preview Recurring Home Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-preview-recurring-home-visits.md)**  


    Calculates the number of service appointments that would be created for a set of proposed recurring home visits without scheduling them.
-   **[Parse Post-Discharge Patient Summary Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-parse-discharge-patient-summary.md)**  


    Parses a validated post-discharge patient summary and returns the summary, the lists of medications and appointments, and the confidence score.

-   **[Reschedule Recurring Home Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-reschedule-recurring-home-visits.md)**  


    Reschedule all the home visits based on the recurrence pattern and scheduling policy provided.

-   **[Schedule Group Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-group-visits.md)**  


    Create visiting records for patient home visits by bundling them into a group and scheduling either a single start-of-care visit or a series of recurring visits associated with the bundled records.

-   **[Schedule Home Health Care Visits Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-schedule-home-healthcare-visits.md)**  


    Creates and schedules home healthcare visits, such as start-of-care or recurring visits, based on specified work types, skills, time slots, and a patient's address.

-   **[Schedule Home Healthcare Visits Manually Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-agent-sched-manual-visits.md)**  


    Schedules start of care and recurring home healthcare visits manually for a clinical service request.

-   **[Schedule Home Visit Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-home-visit.md)**  


    Schedule a home visit for the patient to assess the condition before scheduling the recurring visits for the patient care.

-   **[Schedule Home Visits Manually Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-home-visits-manually.md)**  


    Create start of care or recurring home visits and assign care resources that are manually selected by the scheduler to the visits.

-   **[Schedule Recurring Home Visit Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-recurring-home-visit.md)**  


    Create a set of recurring home healthcare visits and assign service resources to them based on the specified scheduling policy.

-   **[Manage Appointment Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-manage-appointment.md)**  


    Reschedules an existing appointment for a patient to a new date and time, keeping all other appointment details unchanged.

-   **[Update Appointment Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-update-appointment.md)**  


    Update an existing appointment.

-   **[Update Missing Referral Information Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-update-missing-referral-information.md)**  


    Saves missing information collected from a patient or provider for a referral to its linked record, such as a member plan.

-   **[Serialize Identity Verification Context Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-serialize-identity-verification-context.md)**  


    Returns a JSON array of identity verification field descriptors that an Agentforce agent uses to collect caller answers.

-   **[Validate Post-Discharge Patient Summary Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-validate-discharge-patient-summary.md)**  


    Checks whether the result from the Generate Post-Discharge Summary prompt template is in the required format.

-   **[Validate Identity Verification Answers Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-validate-identity-verification-answers.md)**  


    Validates caller-provided answers against the active identity verification session and returns whether verification succeeded.

-   **[Verify or Find NPPES Providers Action](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-verify-nppes-provider.md)**  


    Looks up health care providers in the external NPPES NPI Registry.


