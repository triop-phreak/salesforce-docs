---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20d5b8e53995885b29104742ddfef4cf765362f800b543735ad3f6ecdb5c2f2
title: Transform Agent Considerations and Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_transform_agent_considerations_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_considerations_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a2a424c1c996f83f6f84c7c9f9f299085e2a8411cb2e0ccd69ef3a0211a194e
description: Review how the Transform Agent creates and changes transforms, and resolve common issues such as a create that didn't complete, an unexpected target object, or a run that doesn't start.
products:
  - Data 360
release: "264"
---
# Transform Agent Considerations and Troubleshooting

Review how the Transform Agent creates and changes transforms, and resolve common issues such as a create that didn't complete, an unexpected target object, or a run that doesn't start.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Considerations

- The Transform Agent isn't read-only. It creates, runs, retries, cancels, and deletes transforms, and it writes to target DLOs and DMOs.
- Review generated SQL, target objects, and key fields before running in production.
- The agent enforces Data 360 permissions.
- New targets require a primary key and fully qualified key columns. New DLOs also require a category, plus an event time field if an Engagement DLO.
- New transforms take time to activate; refresh status before running.
- Use **Retry** for creations or runs that didn't complete, **Run** for active transforms, and **Cancel** only for in-progress runs.
- Specify exact objects and fields to avoid unwanted default assumptions.
- Don't confuse the Transform Agent with Agentic Data Transforms, a Tableau Next beta feature.

## Troubleshoot the Transform Agent

If a transform creation or run doesn't complete, check these items.

Transform doesn't become active after creation

Refresh status, because creation can be asynchronous. If creation didn't complete, retry by API name.

Agent prompts for primary key, category, or event time

When creating a new target object, provide a primary key and fully qualified key columns. New DLOs require a category (Profile, Engagement, or Others). Engagement DLOs also require an event time field.

Output writes to the wrong object

Specify the target DLO or DMO in your request. Choose a different target if an existing transform writes to it, or create a new object to give the agent ownership.

Generated SQL is incorrect

Rephrase using explicit object names, field names, and logic. Then verify the SQL returned in the agent panel.

Run doesn't start

Make sure the transform is active and request execution by name or API name. Verify permissions, and wait or cancel if a run is already in progress.

Retry versus Run

Retry recovers creations or runs that didn't complete. Run executes an active transform. Use Run unless recovering a create or run that didn't complete.

Delete didn't remove the target object

Deleting a transform removes its definition, not its target DLO or DMO. Delete target objects separately.

Agent can't find the transform

Reference the API name or ID rather than just the label. Refresh status if recently created.