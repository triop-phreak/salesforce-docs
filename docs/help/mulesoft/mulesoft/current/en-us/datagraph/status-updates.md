---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57c9c3c483ddd8a439fd9465378c0053c46de682d25f0a09a917a962e939d3d4
title: Viewing Status Updates in Anypoint DataGraph
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/datagraph/status-updates.md
canonical_url: https://docs.mulesoft.com/datagraph/status-updates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1126cc9c856bb13bfb6faa13fa590758072455ed46d07af378b000e817913667
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
---
product: DataGraph
---

# Viewing Status Updates in Anypoint DataGraph

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When working with APIs and the unified schema, status updates let you know when the unified schema
is available for querying, when changes to the unified schema have taken effect, and which API
schemas are getting added, removed, or updated.

## Status: Updating

You can add to and update the unified schema at any time. After you apply changes, the status reads
**Updating** and indicates the progress and queued updates. This status update is visible to anyone
in your business group who has permissions for the environment.

![Status indicator shows adding API schema to unified schema](/mulesoft/current/en-us/datagraph/_images/datagraph-status-update-in-process.png)

When the unified schema is updating, you can view the new changes in the schema, make additional
changes, and apply new changes. However, these changes aren’t available to query until the update is
complete.

As queued updates finish, the status changes to **finished**.

![Status indicator shows an update is finished](/mulesoft/current/en-us/datagraph/_images/datagraph-status-update-finished.png)

When all updates are complete, the status changes to **Up to date**.

![Status indicator shows unified schema is up to date](/mulesoft/current/en-us/datagraph/_images/status_uptodate.png)

## Status: On hold

In the case that Anypoint DataGraph is unreachable, the status will change to **On hold**. If you
were attempting any changes, Anypoint DataGraph will automatically apply those changes when it’s
available, and the status will change to **Updating**, with details of which APIs are being added,
removed, or updated.

When the status is **On hold**, you can continue to browse the unified schema and source list, but
you can’t make any edits. You can also run queries against the previously deployed unified schema.

## Fixing Update Conflicts

As you make changes to existing API schemas or add them to the unified schema, Anypoint DataGraph
automatically updates the unified schema’s metadata. This happens instantaneously, and the updated
metadata is stored near real-time.

You may, however, encounter rare cases when there are errors with the metadata—for example, when
another contributor applies a conflicting change at the same time. In such cases, you must ensure
you have the latest version of the unified schema and then re-attempt your change.
