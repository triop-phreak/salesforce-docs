---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b419ab783d9736f9b0de945325f2f0aef7cb62c1395ca2aa31269c7ae9c1944
title: Preparing to Use Shift Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_shift_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32b98188fd7ed22d6dde18e32fee1e7e45f94c8d3aeee4adabfedae68eb042a5
description: Set up Salesforce to use shift segments in Shift Scheduling or Workforce Engagement.
products:
  - Service Cloud
release: "264"
---
# Preparing to Use Shift Segments

Set up Salesforce to use shift segments in Shift Scheduling or Workforce Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Workforce Engagement is scheduled for retirement. See [Workforce Engagement Retirement](https://help.salesforce.com/s/articleView?id=000395130&type=1&language=en_US).

 
| Configuration Steps | Documentation |
| --- | --- |
| Step 1: Follow the steps to set up Salesforce for Shift Scheduling tools. If you want to use shift segments with Intraday Management in Workforce Engagement, ensure that your shifts, service resources, and Intraday Management Dashboard are all associated with the same service territory. Shifts must have a job profile that’s reflected in the Intraday Management dashboard. | [Preparing for Shift Scheduling](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_scheduling_1.htm&release=264.0.0&type=5 "Before your planners can create shifts and assign them, configure Salesforce for shift scheduling.") |
| Step 2: Create shift segment types. | [Create a Shift Segment Type](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_segment_type.htm&release=264.0.0&type=5 "A shift segment type represents an activity that’s performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Engagement, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.") |
| Step 3: Add the Shift Segments related list to the Shifts object. | [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&type=5&language=en_US) |
| Step 4: Create presence statuses to represent activities that support reps engage in during a shift. Phone Calls, Chats, Team Meeting, or Lunch are all examples of presence statuses. | [Create Presence Statuses](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_status.htm&type=5&language=en_US) |
| Optional (Workforce Engagement only): Create an approval process and flow to let support reps accept and decline shifts. | [Automate How Agents Accept and Decline Shift Assignments](https://developer.salesforce.com/docs/atlas.en-us.workforce_engagement.meta/workforce_engagement/wem_automate_accept_reject.htm) |
| Optional (Workforce Engagement only): If you plan to use shift segments with Intraday Management, follow the Admin Checklist for Intraday Management Setup. | [Admin Checklist for Intraday Management Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intraday_management.htm&type=5&language=en_US) |

- **[Create a Shift Segment Type](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_segment_type.htm&release=264.0.0&type=5)**  
    A shift segment type represents an activity that’s performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Engagement, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.