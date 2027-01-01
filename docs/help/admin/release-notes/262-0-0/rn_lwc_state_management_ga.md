---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8294259212e7791334c7ee978001c16c69e5b24d9f80fa7324291f39db01f880
title: Simplify Data Interactions with State Managers for LWC (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lwc_state_management_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_state_management_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f27420652de7f607bca90cab9d9bed8bdccad54a2577b1230d6482d023ec6afa
description: Group and manage data and its related logic more effectively within your apps with state managers. This feature, which is now generally available, includes some changes since the beta release.
products:
  - Cross Cloud
release: "262"
---
# Simplify Data Interactions with State Managers for LWC (Generally Available)

Group and manage data and its related logic more effectively within your apps with state managers. This feature, which is now generally available, includes some changes since the beta release.

**Where:** This change applies to Lightning Experience in all editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note State managers aren’t available in Experience Cloud.

**Why:** State management in Lightning Web Components (LWC) helps you group and manage data and its related logic more effectively within your apps. A state manager provides a structured way to handle application state, making it easier to share data across components, manage complex data interactions, and separate data concerns from presentation logic.

Using state managers, pro-code developers can decouple data-related concerns from component logic. Moving data access out of individual components and into a dedicated state layer helps the Salesforce platform manage data more efficiently. This separation is especially useful for complex applications with many synchronized components, as data is managed separately from user interface concerns.

**How:** State management is described in detail in the Lightning Web Components Developer Guide. The documentation is expanded from the beta, and includes additional code examples. The list of built-in state managers is changed in Summer ’26. Details of built-in state managers are available in [`lightning/stateManager*` State Managers](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers.html).

#### See Also

- [_Lightning Web Components Developer Guide_: Manage State Across LWC Components with State Managers](https://developer.salesforce.com/docs/platform/lwc/guide/state-management.html)