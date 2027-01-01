---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ccaa4b8d29800ad9e499424443fb29e151dc019a9a5ba53f012fa8540f9b1bb
title: Predefined OmniScripts for Automotive Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299349e3cb00b9b03064e974b46a38421a1bed0b118ca5dcec06d3e687a36aca
description: An omniscript is a guided flow that helps users complete a complex business process in few simple steps. Both the guided flows for scheduling test drive and vehicle service appointments are built using omniscripts. These omniscripts also include two reusable omniscripts that help users select a dealer location and an appointment time slot. Customize the four predefined omniscripts if you want to modify the scheduling logic, the validations, or the look and feel of the guided flows.
products:
  - Automotive
release: "264"
---
# Predefined OmniScripts for Automotive Scheduler

An omniscript is a guided flow that helps users complete a complex business process in few simple steps. Both the guided flows for scheduling test drive and vehicle service appointments are built using omniscripts. These omniscripts also include two reusable omniscripts that help users select a dealer location and an appointment time slot. Customize the four predefined omniscripts if you want to modify the scheduling logic, the validations, or the look and feel of the guided flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The following predefined OmniScripts are available in Automotive Cloud.

 
| Name | Description |
| --- | --- |
| ServiceAppointment/LocationSearch | Lets users search for a location based on the name or city of a dealer. You can customize the omniscript to include other search criteria such as postal code or distance range. |
| ServiceAppointment/TimeSlotSelection | Lets users select the date and time for an appointment. You can customize the omniscript to change the type of calendar displayed to the user. |
| AutomotiveScheduler/TestDriveAppointment | Lets users schedule a test drive for a lead or an opportunity. You can customize the omniscript to add a step that lets users choose the type of features they want in the test drive vehicle. |
| AutomotiveScheduler/VehicleServiceAppointment | You can customize the omniscript to change the sequence of selections or add additional steps to the flow. |