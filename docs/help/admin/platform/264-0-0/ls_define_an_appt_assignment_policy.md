---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5735519f13f6e28a33d69c08fa967fd31604e0cf6f913f7617846e3dc21c7f0
title: Define an Appointment Assignment Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_define_an_appt_assignment_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_define_an_appt_assignment_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5dbda0166e39cda054bc4ff2c556d2f192069e68ca2411cd2c7666caeaa1107
description: Define an appointment assignment policy and specify the parameters that are used to calculate the utilization score for service resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Define an Appointment Assignment Policy

Define an appointment assignment policy and specify the parameters that are used to calculate the utilization score for service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Assignment Policies, and then select **Assignment Policies**.
2. Click **New**.
3. Enter a name for the policy.
4. From the Policy Type list, select **Load Balancing**.
5. Select a utilization count type.
    
    Total Appointment Duration
    
    Calculates a service resource’s utilization score based on the total duration of scheduled appointments for that resource.
    
    Number of Appointments
    
    Calculates a service resource’s utilization score based on the total number of scheduled appointments for that resource.
6. Select a utilization calculation frequency.
    
    Parameter-Based
    
    Calculates the utilization score for the number of days that are displayed on the time slot screen. For APIs, the utilization score is calculated for the duration specified in the `getAppointmentCandidates` or `available-territory-slots` API.
    
    Monthly
    
    Calculates service resources’ utilization scores for the entire month during which the appointment is schedule. (This date isn’t the date of appointment.) For an anonymous appointment, the utilization scores are calculated for the entire month that the selected appointment time slot falls in.
    
    For example, if you’re scheduling an appointment on July 8, all appointments in the month of July are considered for calculating the utilization score. For an anonymous appointment, if you select an appointment time slot on August 10, all appointments in the month of August are considered.
    
    Weekly
    
    Calculates service resources’ utilization scores for the entire week during which the appointment is scheduled. (This date isn’t the date of appointment.) For an anonymous appointment, the utilization scores are calculated for the entire week that the selected appointment time slot falls in.
    
    For example, if you’re scheduling an appointment on July 8, all appointments in that week are considered for calculating the utilization score. For an anonymous appointment, if you select an appointment time slot on August 10, all appointments in that week are considered.
7. Save your changes.