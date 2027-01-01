---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d775a657f730ca4072b3a1e2e0b9297d95e1249275810b9946e954c2fcdb5379
title: Multiple Topics for Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_multiple_topics_for_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_multiple_topics_for_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc69acb1780498e5fa46a90e8fccdf8cf16c27e3be7f0668ea13aceba7caf67
description: To add one or more topics (work type groups or work types) to a shift, enable the Multiple Topics for Shifts setting.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Multiple Topics for Shifts

To add one or more topics (work type groups or work types) to a shift, enable the Multiple Topics for Shifts setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For Salesforce Scheduler, use Work Type Groups to define topics. If the Salesforce Scheduler for Health Cloud option is enabled, then use Work Types to define topics.

After the setting is enabled, territory managers and service resources can define the availability of resources for these topics by adding one or more topics to a shift. Salesforce Scheduler shows service resources and resource time slots based on the topic that a user selects when creating an appointment.

- **[Prerequisites to Enable Multiple Topics for Shifts Setting](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&release=264.0.0&type=5)**  
    The Multiple Topics for Shifts feature uses the Shift Work Topic junction object to manage topics supported by shifts. Salesforce Scheduler flows and APIs also use this junction object. Before you enable the Multiple Topics for Shifts setting, migrate information related to supported topics from shift records to shift work topic records and clear the existing work type and work type data.
- **[Enable the Multiple Topics for Shifts Setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_multiple_topics_for_shifts_setting.htm&release=264.0.0&type=5)**  
    To add one or more topics to a shift, enable the Multiple Topics for Shifts setting. After you enable this setting, you can’t disable it.
- **[Appointment Time Slot Calculation for Concurrent Shifts](https://help.salesforce.com/s/articleView?id=platform.ls_determine_appointment_timeslots_for_concurrent_shifts.htm&release=264.0.0&type=5)**  
    A territory manager or a service resource creates concurrent shifts by defining the maximum number of appointments for the associated topic. If they create overlapping shifts with a different concurrency for each of these shifts, then Salesforce Scheduler selects the maximum number of concurrency for a shift duration and minimum concurrency while determining the overlapping time slots within these shifts.