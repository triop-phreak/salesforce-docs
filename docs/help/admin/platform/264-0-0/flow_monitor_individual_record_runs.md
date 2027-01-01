---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 428153388759e4cdd2bb61807e61dee3ad7c2192abfeedb99c3ff2030677e595
title: View Flow Run for Individual
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_monitor_individual_record_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_monitor_individual_record_runs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcc7f9b0533c19f3971d17b3346ac66f393fd02004d37c29738478a5167bbadc
description: Trace an individual's actual execution path through a completed flow run to troubleshoot issues, understand personalization outcomes, or investigate specific customer experiences.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Flow Run for Individual

Trace an individual's actual execution path through a completed flow run to troubleshoot issues, understand personalization outcomes, or investigate specific customer experiences.

Before viewing individual record runs, make sure you have the required permissions and setup:

- To view flow run analytics for an individual, you need the Marketing Cloud Admin and Marketing Cloud Manager permission sets.
- Individual record runs data is available only for marketing flow types with Data 360 element-level logging enabled: Automation Event Triggered flows and Segment Triggered flows.
- Individual record runs data requires Data 360 storage and may impact your credit consumption.
- Individual record runs data is retained based on your Data 360 data retention settings.

Use individual record run data to troubleshoot specific issues and understand how contacts experience your flows:

- Investigate customer complaints: See exactly what messages they received and when
- Verify personalization logic: Confirm that decision elements worked as expected for specific contacts
- Identify flow bottlenecks: Find where individuals are getting stuck or experiencing delays
- Debug error scenarios: Examine the exact conditions that led to element failures
- Validate flow changes: Compare paths taken before and after modifications

1. Open the flow version in Flow Builder.
2. Click ![View Additional Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_view_additional_analytics.png) on the canvas.
3. From the dropdown menu, select **View Flow Run for Individual**.
4. In the modal that opens, find the individual whose flow run you want to examine.
    
    The record selection modal displays key information about each flow run:
    
    - Individual ID: The unique identifier for the person
    - First Name and Last Name: When available from the individual's profile
    - Flow Status: Completed, In Progress, Error, or other execution states
    - Flow Scheduled Time: When the flow run was initiated
    - Flow Completed Time: When the flow run finished (if completed)
5. Apply filters to the table using data such as name or flow run status.
6. If an individual has multiple flow runs, locate the specific instance with the start time you want to examine.
7. Click on the row for the flow run you want to examine and click **Select**.
    
    The canvas updates to show their actual execution path with blue lines indicating the exact route taken through the flow and an element-by-element breakdown in the side panel of the individual's path through the flow.

After selecting an individual's flow run, the canvas displays their exact execution path with blue highlighting, and a side panel shows chronological details for each element they encountered. Each element displays timestamped information including scheduled time, completion time, current status, and error details when applicable. To view analytics for a different individual, click **Select Flow Run for Individual** and search for the desired user.