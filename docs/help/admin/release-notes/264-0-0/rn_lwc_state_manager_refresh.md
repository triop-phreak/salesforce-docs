---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34f5cd1d46e94a5690e22f44c8a90850a8b6ea62d6f182c9d995cdc310cd1ba
title: Refresh State Manager Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lwc_state_manager_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_state_manager_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16aa7c6529106da0463422aed755bddb100b7b176d57d1191cdf71662f9c9f22
description: Call the refresh() action on a built-in state manager to fetch the latest data from the server. Use refresh() to update state managers that expose list- or query-shaped data, such as related list records, without reconfiguring the state manager or reloading the page.
products:
  - Cross Cloud
release: "264"
---
# Refresh State Manager Data

Call the refresh() action on a built-in state manager to fetch the latest data from the server. Use refresh() to update state managers that expose list- or query-shaped data, such as related list records, without reconfiguring the state manager or reloading the page.

**Where:** This change applies to Lightning Experience in all editions.

**How:** Call `refresh()` on a state manager instance when its `status` is `loaded`. The action returns a `Promise<void>` that resolves after the state manager's `data` property contains the refreshed data. For more information, see [Refresh Action](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.html#refresh-action) in the Lightning Web Components Developer Guide.