---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c75118d5631e62e71b07f1d93bb9bef35fc50dfd5a0d6e49f615dcb7fd665d
title: Schedule-Triggered Flow Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_trigger_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b592495da2f3579b19dd87d62571bd41ea6a8ee1d494227f175cc96934654030
description: A schedule-triggered flow starts at a specified time, runs on a specified frequency, and processes a batch of records. Review these considerations, limits, and special behaviors before creating or activating a schedule-triggered flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Schedule-Triggered Flow Limits and Considerations

A schedule-triggered flow starts at a specified time, runs on a specified frequency, and processes a batch of records. Review these considerations, limits, and special behaviors before creating or activating a schedule-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Because schedule-triggered flows run on a schedule and can process many records, it's important to review the limits, security, callouts, and how retries are handled before building.

Review these schedule-triggered flow considerations.

Permissions and Security:

- If the Manage Data Export permission is set to Raise session to high assurance in [Session Security Level Policies](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US), you can't activate or deactivate a schedule-triggered flow in Flow Builder.
    
    - Schedule-triggered flows check the Data Export permission when they're activated or deactivated, regardless of whether the flow uses Scheduled Data Export.
    - If this permission requires a high assurance session, you can't activate or deactivate the flow unless you meet the high assurance requirements.
    
    To activate or deactivate the flow, you can either:
    
    - Set Manage Data Export to None in Session Security Level Policies.
    - Set Session Security Level Required at Login to High Assurance in the user's profile.
- To activate an autolaunched flow that has a trigger, make sure that you have the View All Data permission.
- If you configure an Update Records element to use the ID and all field values from the $Record global variable, enable Filter inaccessible fields from flow requests in your org's process automation settings. Otherwise, the flow fails because the Update Records element tries to set the values for system fields and other read-only fields.

Flow Running User:

The Default Workflow User set in Process Automation Settings is the running user for schedule-triggered flows.

Start Behavior:

- A schedule-triggered flow starts at the specified time and frequency. You can't start a schedule-triggered flow by any other means.
- The Start Time field value is based on the Salesforce org's default time zone.
- If a flow is scheduled to run one time with a date and time that has passed, the flow doesn't run.

Sandboxes:

- After a sandbox refresh completes, scheduled flows that were active in the sandbox can run immediately in the refreshed sandbox.

Limits and Batching:

The maximum number of schedule-triggered flow interviews for a single flow is 250,000. The maximum number of schedule-triggered flow interviews per 24 hours is 250,000, or the number of user licenses in your org multiplied by 200, whichever is greater. Each record retrieved by the schedule-triggered flow's query creates one interview.

- If you specify an object so that the flow runs for a batch of records, set the time, frequency, and record conditions to avoid reaching the limit. By default, a schedule-triggered flow's query retrieves records in batches of 200, but you can set the batch size from 1 to 200. Setting a low maximum batch size can increase processing time depending on the batch size and total number of records to run.
- To check how many records a schedule-triggered flow runs on, use debug logs to track the number of records with the SCHEDULED\_FLOW\_DETAIL event.
- If your org reaches the limit, Salesforce sends a flow error email.

Deleting Schedule-Triggered Flows:

If you delete a schedule-triggered flow from the Scheduled Jobs page in Setup, you also cancel all future recurrences of that flow. To enable future runs, deactivate and reactivate the flow.

Callouts and Apex:

- If you need a schedule-triggered flow to run Apex code, don't enable the Require User Access to Apex Classes Invoked by Flow update. If you activate the release update, schedule-triggered flows fail when they run Apex.
- If a schedule-triggered flow meets these criteria, the flow supports callouts without a Wait element.
    - Processes a batch of records
    - Runs on API version 63.0 and later
- If it doesn't meet the criteria, the schedule-triggered flow can make callouts only after running a Wait element. For example, without a Wait element, the flow can't access external objects, run Apex actions that make callouts, or run actions that are generated from External Services registrations.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip You can insert a Wait element that pauses the flow for only a moment. Configure the resume event to pause until a specified time, with a specific time as the time source. For the base time, specify the `$Flow.CurrentDateTime` global variable. Then set the offset to 0 hours. At run time, a Wait element that's set up this way typically pauses the flow for less than a minute.
- Synchronous Apex transactions invoked by an asynchronous flow contribute to synchronous per-transaction Apex limits. Asynchronous flows include scheduled flows and flows with scheduled or asynchronous paths.

Error Handling:

- At run time, if a schedule-triggered flow has a Create Records, Delete Records, Get Records, or Update Records element that processes multiple records and some records fail, all records are rolled back. The successful records are tried again. If the flow has another Create Records, Delete Records, Get Records, or Update Records element later in the flow that processes the same failed records, all changes are rolled back and the flow transaction fails.

#### See Also

- [Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&release=264.0.0&type=5 "A schedule-triggered flow starts at the specified time and frequency for a batch of records. Configure the schedule trigger in the Start element of your autolaunched flow.")
- [Troubleshooting Flow Run Time Errors](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&release=264.0.0&type=5 "Learn how to troubleshoot and resolve flow errors and unexpected behavior in your flows that occur after activation. Interpret error emails, and use best practices to identify and resolve issues quickly.")
- [Flow Operations and Read-Only Fields](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields_parent.htm&release=264.0.0&type=5 "Understand when flows have read-only access to field values. You can control the behavior when a flow tries to update a read-only field and remove read-only field values from flow operations.")
- [Flow Builder Debugger Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_troubleshooting.htm&release=264.0.0&type=5 "Use these considerations when you debug a flow in Flow Builder.")
- [Process Automation Settings](https://help.salesforce.com/s/articleView?id=platform.automation_about_settings.htm&release=264.0.0&type=5 "Salesforce provides various settings for platform automation to help customize and streamline business processes.")