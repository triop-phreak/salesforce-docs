---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a8287d2cb1d04a817c50f4a932197de255b0a09742f23043c5621a28e2a9a21
title: Appointment Distribution Implementation Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_appointment_distribution_implementation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_appointment_distribution_implementation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1921623e8bc4c5baf7ac9655fd42908abfae76fa5d7b14e8069c78b52cd238df
description: Learn about the limitations for appointment distribution, and plan your implementation accordingly.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Appointment Distribution Implementation Considerations

Learn about the limitations for appointment distribution, and plan your implementation accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- For appointment distribution to work as expected, set the Time Slot Preload Multiplier attribute to 1. For more information, see [Flow Screen Component: Select Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&release=264.0.0&type=5 "Enables users to select a service appointment time.").
- For appointment distribution to work effectively, after enabling the required settings, give the system a few weeks to capture sufficient data for calculating utilization scores for service resources.
- To prevent incorrect utilization scores, service resource absences and the date from when a resource becomes eligible for an appointment aren’t considered in the utilization calculation. For example, a resource is on leave for the first half of a week and the utilization calculation frequency is set to weekly in the appointment assignment policy. That resource can be incorrectly treated as one of the least utilized resources for that week. The same scenario applies for a resource who joins the organization mid-week.
- For an appointment assignment policy, 1 day is the minimum period that’s considered when calculating the utilization score even if you specify a smaller From and To range for the Parameter-Based option. For weekly or monthly frequency, the applicable week or month that’s considered for calculating the utilization score is based on the user locale.
- In addition to Salesforce Scheduler, Salesforce has Field Service and several other products that create service appointment records. Let’s say you’ve two or more of these products in the same org. If a service resource takes appointments from every product, then every appointment is considered for calculating the utilization score for that service resource.
- If the Appointment Distribution option is enabled and the Use service territory member’s shift option is selected in the scheduling policy, Scheduler shows the service resources by filtering. The resources are filtered based on the value in the Number of Resources to Show (Appointment Distribution) flow attribute. Scheduler then considers the available shifts for the filtered service resources.