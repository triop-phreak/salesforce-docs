---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6614da98ae585a34789c033068b505a3ab788e87b3ddf9f2a37f7825661c0f0
title: Process Usage-Based Entitlements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_usage_entitlements.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_usage_entitlements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c727d6179a93374d3a54e42ad86b10d87a84d6e34565911adf617851b8da2375
description: Like feature licenses, usage-based entitlements don’t limit what you can do in Salesforce; they add to your functionality. If your usage exceeds the allowance, Salesforce contacts you to discuss additions to your contract. In the meantime, your processes continue to run as usual.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Process Usage-Based Entitlements

Like feature licenses, usage-based entitlements don’t limit what you can do in Salesforce; they add to your functionality. If your usage exceeds the allowance, Salesforce contacts you to discuss additions to your contract. In the meantime, your processes continue to run as usual.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_usage_entitlements__d3632e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_usage_entitlements__d3632e347"><a name="process_usage_entitlements__d3632e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

For per-month entitlements, your contract determines the start and end of the month. You can view the start and end dates for your org’s usage-based entitlements on the Company Information page in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

- When a process built in Process Builder launches a flow, both the process and the flow count toward your allocation of flow interviews.
- If you enable recursion for a process built in Process Builder, a separate flow interview starts each time the process evaluates a record. Each flow interview counts toward your allocation of flow interviews.

This table describes the free allocations that are granted based on your org’s edition.

    
| Per-Org Usage-Based Entitlement | What’s Counted | Essentials and Professional Editions | Performance and Developer Editions | Enterprise and Unlimited Editions |
| --- | --- | --- | --- | --- |
| Maximum flow interviews without UI per month | Interviews of flow types that can’t have screen elements, such as autolaunched flows, transaction security flows, and processes built in Process Builder | 10,000,000 | 10,000,000,000 | 10,000,000,000 |

If you have questions about increasing your allocation, contact your Salesforce account executive.

#### See Also

- [Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&language=en_US)
- [View Your Salesforce Org’s Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_viewing.htm&language=en_US)
- [Reevaluate Records in the Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_advanced_reevaluate.htm&release=264.0.0&type=5 "When you add objects to your process, you can choose to evaluate a record multiple times in a single save operation.")
- [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.")
- [How Does Salesforce Process Scheduled Actions?](https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled_processing.htm&release=264.0.0&type=5 "Understand the expected behavior for processing scheduled actions based on which type of schedule they’re associated with, whether the field changed, and whether the process was deactivated.")