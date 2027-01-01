---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47543a68a2c725ef4722f20c08e69b1f1904ffb7be71be84764e845efd16c1f3
title: Schedule-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_trigger_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84cec861040bf196eca3f08b6f4e866644e89751cb7eee997f78faf1918d9e0d
description: A schedule-triggered flow starts at the specified time and frequency for a batch of records. Configure the schedule trigger in the Start element of your autolaunched flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Schedule-Triggered Flows

A schedule-triggered flow starts at the specified time and frequency for a batch of records. Configure the schedule trigger in the Start element of your autolaunched flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Schedule an autolaunched flow to start at a specific time and set it to run one time, daily, or weekly. To have the scheduled flow run for a batch of records, specify the object and the filter conditions that each record is required to meet.

A flow interview runs for each record in the batch and stores all of the record’s field values in the `$Record` global variable.As you build the scheduled flow, reference the `$Record` global variable to access the record’s field values.

If you configure an Update Records element to use the ID and all field values from the $Record global variable, enable **Filter inaccessible fields from flow requests** in your org’s process automation settings. Otherwise, the flow fails because the Update Records element tries to set the values for system fields and other read-only fields.

You can monitor scheduled flows from the Scheduled Jobs page in Setup.

#### See Also

- [Schedule-Triggered Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&release=264.0.0&type=5 "A schedule-triggered flow starts at a specified time, runs on a specified frequency, and processes a batch of records. Review these considerations, limits, and special behaviors before creating or activating a schedule-triggered flow.")
- [Flow Builder Debugger Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_troubleshooting.htm&release=264.0.0&type=5 "Use these considerations when you debug a flow in Flow Builder.")
- [Process Automation Settings](https://help.salesforce.com/s/articleView?id=platform.automation_about_settings.htm&release=264.0.0&type=5 "Salesforce provides various settings for platform automation to help customize and streamline business processes.")