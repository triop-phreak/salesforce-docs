---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a7bd130eb28deabde5e0f8cc1b2c669bde26b9f71f66a082d167f5aa27875c
title: Predefined FlexCards for Automotive Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce1b31b6e1d45b5c29fda9fafb6cace9d1d1ab5dbe1ece83ac2d3e34a3f63d9
description: A flexcard displays information in an OmniScript-based flow and helps users perform certain actions on screen. The guided flows for scheduling test drive and vehicle service appointments include multiple flexcards that determine the look and feel of the steps in the flow. Customize the predefined flexcards if you want to modify the type of information displayed to the user and the general formatting of the content.
products:
  - Automotive
release: "264"
---
# Predefined FlexCards for Automotive Scheduler

A flexcard displays information in an OmniScript-based flow and helps users perform certain actions on screen. The guided flows for scheduling test drive and vehicle service appointments include multiple flexcards that determine the look and feel of the steps in the flow. Customize the predefined flexcards if you want to modify the type of information displayed to the user and the general formatting of the content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The following predefined FlexCards are available in Automotive Cloud.

  
| Name | Used in OmniScript | Description |
| --- | --- | --- |
| DateSelection | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Displays a calendar in which the user can select a date. You can customize the flexcard to change the look and feel of the month or year picker. |
| TimeSlotSelection | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Displays available time slots for a specific date that the user can select. You can customize the flexcard to change the placement of the slot blocks on the page. |
| DealerLocationSearch | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Allows the user to search for and select a dealer location based on the dealer’s name or city. You can customize the flexcard to change the search box and the empty state message for the screen. |
| WorkTypeGroupSelection | Used in the VehicleServiceAppointment omniscript | Allows the user to select a work type group for the vehicle service appointment. You can customize the flexcard to change the list of attributes shown for each work type group. |
| ServiceResourceSelection | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Allows users to select a service rep for vehicle service and test drive appointments, and also a vehicle for a test drive appointment. You can customize the flexcard to change the list of attributes shown for each service resource. |
| AutomotiveSchedulerAppointmentBookingResult | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Displays the final message for a successful or failed scheduled appointment. You can customize the flexcard to change the message displayed to the user. |
| AutomotiveSchedulerDuplicateTestDriveWorkTypesEmptyState | Used in the TestDriveAppointment omniscript | Displays a message informing the user that there are multiple work types of category Test Drive, and that they can’t proceed with the appointment booking. You can customize the flexcard to change the message displayed to the user. |
| AutomotiveSchedulerDealerServiceTerritoryEmptyState | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Displays a message informing the partner user that they can’t book an appointment because their business profile isn’t associated with a service territory. You can customize the flexcard to change the message displayed to the user. |
| AutomotiveSchedulerIncorrectAccessEmptyState | Used in both the TestDriveAppointment and VehicleServiceAppointment omniscripts | Displays a message informing the user that they don’t have the required object or record access that lets them schedule an appointment. You can customize the flexcard to change the message displayed to the user. |
| AutomotiveSchedulerReviewTestDriveAppointmentDetails | Used in the TestDriveAppointment omniscript | Displays key information about a test drive appointment before the user confirms the appointment. You can customize the flexcard to change the list of fields and values displayed to the user. |
| AutomotiveSchedulerReviewVehicleServiceAppointmentDetails | Used in the VehicleServiceAppointment omniscript | Displays key information about a vehicle service appointment before the user confirms the appointment. You can customize the flexcard to change the list of fields and values displayed to the user. |