---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff6896d2fbb9588ee6609f2e8c939ceaf3f6f7cf22d67390fc850df93e1f989
title: Printer Management Process Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_example_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_example_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad303a95f68e376d030edd122b90b01946b035bb823d742d95498a1f8545219
description: The example demonstrates how you can use Process Builder to subscribe to and evaluate a platform event.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Printer Management Process Example

The example demonstrates how you can use Process Builder to subscribe to and evaluate a platform event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_example_event__platform_events_editions_ph"><a name="process_example_event__platform_events_editions_ph"></a><strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Enterprise</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Starting in Summer ’23, you can’t create new processes. You can still activate, deactivate, and edit any existing processes. To migrate existing processes, use the [Migrate to Flow tool](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions."). For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

Using platform events and the Salesforce REST API, your printer publishes a Printer Status event at the end of each work day. This event includes the printer’s serial number, how much ink and paper it has, and how many pages it has printed in total.

When Salesforce receives the Printer Status event, your Printer Management process uses the serial number to find a matching asset in your Salesforce org.

![Trigger for an Event process that uses Serial Number to match the event to an asset record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_trigger_event.png)

If the process finds a match, it evaluates the event’s data.

- The first criteria always update the asset’s print count.
- The second criteria checks if the ink is low. If so, it launches a flow that orders more ink and assigns a service technician to install the ink cartridge.
- The third criteria checks if the paper is low. If so, it launches a flow that orders more paper and assigns a service technician to add the paper.

![Screenshot of example process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_events_example.png)

#### See Also

- [_Platform Events Developer Guide_: Considerations for Defining and Publishing Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm)