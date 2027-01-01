---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe40d1a963029900e84c8e3318c3d6323d18f3ed67a2c64fb10d19cd5d6f9c3
title: Check Calendars to Determine Availability of Service Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_read_calendars_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_read_calendars_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912ca52183061dbefe1095de93dead358cb68027af1ed6c9019488ee3ca32051
description: During an appointment scheduling process, Salesforce Scheduler can check Salesforce calendar events and even external systems to determine the availability of service resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Check Calendars to Determine Availability of Service Resources

During an appointment scheduling process, Salesforce Scheduler can check Salesforce calendar events and even external systems to determine the availability of service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Check Salesforce Calendar to Determine Resource Availability](https://help.salesforce.com/s/articleView?id=platform.ls_read_salesforce_calendar.htm&release=264.0.0&type=5)**  
    Enable the Check Salesforce Calendar for Resource Availability scheduling policy rule if you want Salesforce Scheduler to avoid scheduling conflicts with manually created calendar events.
- **[Check External Systems to Determine Availability of Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_read_external_events_overview.htm&release=264.0.0&type=5)**  
    Use the provided LxScheduler.ServiceResourceScheduleHandler Apex interface to write an Apex class that checks external systems, such as external calendar events, to find time slots where service resources are already booked. Then associate this Apex class with Salesforce Scheduler flows or API calls through the Check External Systems for Resource Availability scheduling policy rule.
- **[Integrate External Calendars Using Einstein Activity Capture For Partner Users](https://help.salesforce.com/s/articleView?id=platform.ls_external_calendar_integration_for_partner_users.htm&release=264.0.0&type=5)**  
    Show partner availability by integrating external calendars using Einstein Activity Capture and Partner Cloud.