---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 786137a4095f3d4d0899cee3d3d33063b87e339321082366956e9cfbabb6cb74
title: Shift Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_shift_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_shift_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72291ceb966b168ae4b4122891a50997e4216672092b005538d3708950f35332
description: Shift segments show team leads and support reps a granular breakdown of activities assigned during a shift.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Shift Segments

Shift segments show team leads and support reps a granular breakdown of activities assigned during a shift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

Planners or team leads can edit shift segments before or during a shift in response to fluctuating service demands. Support reps can view their assigned shift segments in Home in Workforce Management or on the Shift record in a related list. In Workforce Management, shift segments work hand-in-hand with Intraday Management to monitor under- or overstaffing, make real-time adherence updates, and notify support reps when their schedule is changed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Home and Intraday Management are available only in Workforce Management.

Each shift segment represents an activity, such as phone calling, a meeting, or break, with a start and end time during a support rep's shift. Each shift segment represents a specific type of work (chat, email, or phone call); non-work activity (meeting or training); or break (break or lunch). Create shift segments in 5-minute increments and add them to shifts.

## How Support Reps Use Shift Segments

Support reps can begin their shift and check segments to see the breakdown of their workday.

- In Workforce Management, support reps can see shifts and shift segments in Home.
- With Shift Scheduling, support reps can open their Service Resource record, click an assigned shift, and view the Shift Segments related list.

## How Team Leads Use Shift Segments

A team lead's experience with shift segments depends on whether you're using Intraday Management in Workforce Management or using Shift Scheduling.

  
| Functionality | With Shift Scheduling or Without Intraday Management | With Intraday Management |
| --- | --- | --- |
| Assign shifts and shift segments to support reps on the Shifts tab. | X | X |
| Update shift segments on the Shifts tab. | X | X |
| View staffing levels for the current business day in the Intraday Management dashboard, and adjust shift segments in response to fluctuating demands. |   | X |
| View if a support rep is out of adherence with a shift segment in the Intraday Management Dashboard when using an Omni-Channel queue-based routing workflow, and adjust the shift segment in response. |   | X |

Planners who use Shift Scheduling or who aren't using Intraday Management in Workforce Management can review and edit shift segments only in a shift's related list.

## Team Management View in Intraday Management

Team leads who use Intraday Management in Workforce Management can review and edit shift segments in the Team Management View.

By combining shift segments with Intraday Management, you can notify support reps about assignment changes, and they can notify team leads when they're out of adherence.

  
| Functionality | Without Intraday Management | With Intraday Management |
| --- | --- | --- |
| View assigned shifts and shift segments in Home. | X | X |
| Approve or reject shift segment assignments in Home if the admin has applied an approval process and flow. | X | X |
| Receive an email when a shift or shift segment is assigned to them or changed. |   | X |
| Trigger an out-of-adherence flag to the team lead when using the Omni-Channel widget to set a service presence status. If the status in the widget differs from the service presence status of the support rep's assigned shift segment past a time threshold, the support rep is flagged as out of adherence. |   | X |

If your admin has set up an approval process and flow in Workforce Management, a service rep can click a pending shift in Home to approve or reject it.

The Approval History page provides both options.

- **Preparing to Use Shift Segments**
    
    Set up Salesforce to use shift segments in Shift Scheduling or Workforce Management.
- **Create a Shift Segment**
    
    Each shift segment represents a work activity with a start and end time during a support rep's shift. Assign a shift segment to a support rep to let the support rep know how to spend that time.

- **[Preparing to Use Shift Segments](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_prepare_shift_segments.htm&release=264.0.0&type=5)**  
    Set up Salesforce to use shift segments in Shift Scheduling or Workforce Management.
- **[Create a Shift Segment](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_segment.htm&release=264.0.0&type=5)**  
    Each shift segment represents a work activity with a start and end time during a support rep's shift. Assign a shift segment to a support rep to let the support rep know how to spend that time.