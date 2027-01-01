---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e533dfc253784fe593a5ca81fa983ec1e7149605c5a199cbb268ba81250306e
title: Predefined Omnistudio Data Mappers for Automotive Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06eb6d3636b5003f43c4f6ff93dbbaf26b3755f220dcfe6e8df0fca6dc3d5396
description: Omnistudio Data Mapper is a mapping tool that enables you to extract, transform, and load Salesforce data for use in an Omniscript. Both the guided flows for scheduling test drive and vehicle service appointments include multiple data mappers. The data mappers read data from objects, captures new and changed data based on a user’s selections, and writes back transformed data to the flexcards, integration procedures, and omniscripts. Customize the predefined data mappers if you want to modify the input parameters for the JSON output during Extract and Transform, or if you want to modify the JSON output field mappings during Load.
products:
  - Automotive
release: "264"
---
# Predefined Omnistudio Data Mappers for Automotive Scheduler

Omnistudio Data Mapper is a mapping tool that enables you to extract, transform, and load Salesforce data for use in an Omniscript. Both the guided flows for scheduling test drive and vehicle service appointments include multiple data mappers. The data mappers read data from objects, captures new and changed data based on a user’s selections, and writes back transformed data to the flexcards, integration procedures, and omniscripts. Customize the predefined data mappers if you want to modify the input parameters for the JSON output during Extract and Transform, or if you want to modify the JSON output field mappings during Load.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The following predefined data mappers are available in Automotive Cloud.

 
| Name | Description |
| --- | --- |
| AutoSchedulerDefaultDate | Sets the default date on the calendar for time slot selection when the screen loads for the first time. |
| AutoSchedulerDateText | Formats the date text to display on the date and time slot selection screen of the scheduling wizard. |
| AutoSchedulerDateForward | Sets the date in the scheduling wizard as the next day when the user clicks Next Day. |
| AutoSchedulerDateBack | Sets the date in the scheduling wizard as the previous day when the user clicks Previous Day. |
| AutoCloudSchedulerCheckEntityAccess | Validates that a user has the required object and record access to schedule a service appointment. |
| AutoCloudSchedulerDRExtractForAppointment | Fetches the input JSON containing the vehicle service appointment details, and sends it to the appointment scheduling API. |
| AutoCloudSchedulerDRExtractForTDAppointment | Fetches the input JSON containing the test drive appointment details, and sends it to the appointment scheduling API. |
| AutoCloudSchedulerFilterDealers | Filters dealer locations based on the dealer name or city entered as search input by the user. |
| AutoCloudSchedulerGetAppointmentTimeSlotsSelection | Fetches the date and time slot selected by the user for a service appointment. |
| AutoCloudSchedulerGetAppointmentTypes | Fetches all work types of Vehicle Service category in the org. |
| AutoCloudSchedulerGetBusinessProfile | Fetches the business profile of a partner user’s account. |
| AutoCloudSchedulerGetServiceResources | Fetches all Service Resource records associated with a service territory and selected work type. |
| AutoCloudSchedulerGetServiceTerritories | Fetches all Service Territory records associated with a partner user, or based on location search specifications. |
| AutoCloudSchedulerGetTestDriveAppointmentTypes | Fetches all active work types of Test Drive category in the org. |
| AutoCloudSchedulerGetUserDetails | Fetches the details of the user who initiates a service appointment. |
| AutoCloudSchedulerGetVehicles | Fetches all Vehicle records based on asset-type service resources associated with a service territory and selected work type. |
| AutoCloudSchedulerMergeServiceResourcesListsAndRemoveDuplicates | Displays the list of available service resources and their next availability date and time. |
| AutoCloudSchedulerModifyNextAvailabilityDateTime | Formats the information for service resource name, service resource type, and next availability date and time for the service resource options shown to the user. |
| AutoCloudSchedulerNoDealerFound | Sets values for the empty state displayed to the user when no results are found that match the search input. |
| AutoCloudSchedulerReviewAppointment | Displays summary of a service appointment before the user proceeds with the booking. |
| AutoCloudSchedulerSetAppointmentTimeSlotsSelection | Sets the selected date and time values for the review appointment details screen. |
| AutoCloudSchedulerSetDefaultDateForIP | Sets the default date as the current date before the user selects a date and time slot. |
| AutoCloudSchedulerTranformInputForTimeSlotSelection | Creates the date and time input in a specific format for the date time selection screen. |
| AutoCloudSchedulerTransformDRForFinalAppointmentScheduling | Generates the JSON data that’s sent as an input to the API for scheduling the appointment. |
| AutoCloudSchedulerTransformGetServiceResourcesResponse | Transforms the input data to generate the service territory ID, service resource ID, and next availability date and time for the service resource options shown to the user. |
| AutoCloudSchedulerTransformInputForGetServiceResources | Transforms the input data to identify the list of available service resources. |
| AutoCloudSchedulerUploadComment | Updates the Comment field on a Service Appointment record. |