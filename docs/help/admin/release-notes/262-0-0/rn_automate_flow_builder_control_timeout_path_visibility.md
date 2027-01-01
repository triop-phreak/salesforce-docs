---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b39b508d56342d0efee10a3fc00ece1a6053513079d48d129ac1db0931ce192a
title: Control Timeout Path Visibility for Asynchronous Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_control_timeout_path_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_control_timeout_path_visibility.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a997627529b44812d0e7797941a0fcfc47a9f897b0c2556546f39afd3b9aeb
description: Asynchronous actions now show only the Completed path by default when added to flows in Auto-Layout mode, reducing canvas clutter. You can still optionally include the Timed Out path for asynchronous actions.
products:
  - Cross Cloud
release: "262"
---
# Control Timeout Path Visibility for Asynchronous Actions

Asynchronous actions now show only the Completed path by default when added to flows in Auto-Layout mode, reducing canvas clutter. You can still optionally include the Timed Out path for asynchronous actions.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** Open the asynchronous action’s property panel. In the Set Timeout Length section, select **Include timeout path**. The timeout path appears on the canvas, where you can define custom behavior for when the action exceeds the timeout period.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The Include timeout path toggle is enabled only in Auto-Layout mode when an End element is the sole element in the Timed Out path.

For existing flows with asynchronous actions, deselect **Include timeout path** to hide unconfigured timeout paths and simplify your flow canvas.

If you don't include the timeout path, the flow throws an error when the action times out. To handle errors without a timeout path, connect a Fault path to the Action element.