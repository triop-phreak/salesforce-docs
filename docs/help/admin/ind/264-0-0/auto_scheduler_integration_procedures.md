---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 342afebd160f6f9ecb9be5a53590cb827fab325df1055cd61ff7895b52caa945
title: Predefined Integration Procedures for Automotive Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd845f5f42a676d2794a37d4b3970f7098672a8d134e3b7e0d6a560a3c9dd74
description: An integration procedure helps you save, retrieve, and manipulate data for use in an OmniScript. Both the guided flows for scheduling test drive and vehicle service appointments include multiple integration procedures. The integration procedures process data from multiple sources, and uses multiple dataraptors to send the transformed data to the Salesforce Scheduler APIs. Customize the predefined integration procedures if you want to modify the type of data you’re sending to the APIs.
products:
  - Automotive
release: "264"
---
# Predefined Integration Procedures for Automotive Scheduler

An integration procedure helps you save, retrieve, and manipulate data for use in an OmniScript. Both the guided flows for scheduling test drive and vehicle service appointments include multiple integration procedures. The integration procedures process data from multiple sources, and uses multiple dataraptors to send the transformed data to the Salesforce Scheduler APIs. Customize the predefined integration procedures if you want to modify the type of data you’re sending to the APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The following predefined Integration Procedures are available in Automotive Cloud.

 
| Name | Description |
| --- | --- |
| GetLocations | Fetches service territory records based on the work type group, and filters the list based on the dealer name or city. |
| GetServiceResources | Fetches service resource records based on the work type group and the service territory. |
| GetServiceTerritory | Fetches the service territory record related to a partner’s business profile. |
| GetTimeSlots | Fetches the available time slots for an appointment based on the work type and resource. |
| ScheduleVehicleService | Schedules a service appointment for a vehicle. |
| ScheduleTestDrive | Schedules a test drive appointment for a lead or an opportunity. |