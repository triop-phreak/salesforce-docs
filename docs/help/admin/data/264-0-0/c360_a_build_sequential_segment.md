---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4542c3af69ff4a7d76e36f96212f1da966bae0d4725b7de7269da9755982e47
title: Build a Segment Based on a Sequence of Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_build_sequential_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_build_sequential_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e586a7404f09486f901afc8d45c6175c82657fd2f46497fc7f8aeb5be7e330
description: Build a segment that qualifies individuals when engagement events occur in a specified order and within configured time windows.
products:
  - Data 360
release: "264"
---
# Build a Segment Based on a Sequence of Events

Build a segment that qualifies individuals when engagement events occur in a specified order and within configured time windows.

- Open a new or existing segment for individuals in Segment Builder.
- Identify the engagement data model objects (DMOs) and attribute filters that represent the events you want to sequence.
- Start with an engagement DMO. Sequencing isn't available for other DMOs.
- Plan at least two sequence steps. A sequence supports up to four steps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important After you enable sequencing for a container, you can't turn it off. To return to aggregation filtering, delete the sequence container and add a new aggregation container.

1. On the Include or Exclude tab, drag an engagement DMO from Related Attributes into the canvas.
2. Configure the first event filter. For example, set **Email Channel Action** to **Clicked**.
3. Select **Enable Sequencing**.
4. In the confirmation prompt, select **Confirm**.
    
    The existing filter becomes step 1, and the step displays its read-only event timestamp anchor.
5. Drag another engagement DMO into the drop zone below step 1.
    
    This adds the next step and activates the connector between the steps.
6. Select **Then** or **Then Not** for the connector.
7. Select a time mode, enter the required value, and select a unit.
    
    Use **Within X** when the next event must occur within the specified time. Use **After X but Within Y** when the next event must occur no sooner than X and no later than Y after the preceding event.
8. Configure the filter for the next step.
9. **Optional:** Add more event steps. A sequence supports up to four steps.
10. **Optional:** Set the window for the entire sequence.
    
    Keep every connector window at or below 30 days and the total sequence duration at or below 90 days.
11. Select **Done** after the sequence has at least two steps and every connector has the required time values.
12. **Optional:** Calculate the population, and then save the segment.

The saved container represents the ordered event sequence. The container shows the configured steps, anchors, connectors, and an optional sequence-level window. A **Then** connector qualifies individuals who complete the next event after the preceding event within its configured window. A **Then Not** connector qualifies individuals who complete the prior event but don't complete the next event within its configured window.