---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f4a47619f36266d02b1be5d30a605401ef7a3bcbc9e1c3fb83a892a9087772e
title: Validate Production Readiness During a Release Upgrade by Using a Non-Preview Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sandbox_non_preview_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sandbox_non_preview_selection.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4200158c6f53fad3597e92be890c911e33689cf0973ee7263e461bdbe59b837f
description: During the transition from one Salesforce major release to another, sandboxes get upgraded on different timelines based on their release type. Preview sandboxes provide early access to new features and are upgraded approximately 6 weeks before production orgs, while non-preview sandboxes are upgraded as the major release upgrade completes. Between the completion of a major release upgrade and the start of the next release upgrade, we attempt to create preview sandboxes by default when you create or refresh a sandbox. Now, you can choose to create a non-preview sandbox during this window of time. Previously, you could create a non-preview sandbox during this time window only by contacting Salesforce Customer Support.
products:
  - Cross Cloud
release: "262"
---
# Validate Production Readiness During a Release Upgrade by Using a Non-Preview Sandbox

During the transition from one Salesforce major release to another, sandboxes get upgraded on different timelines based on their release type. Preview sandboxes provide early access to new features and are upgraded approximately 6 weeks before production orgs, while non-preview sandboxes are upgraded as the major release upgrade completes. Between the completion of a major release upgrade and the start of the next release upgrade, we attempt to create preview sandboxes by default when you create or refresh a sandbox. Now, you can choose to create a non-preview sandbox during this window of time. Previously, you could create a non-preview sandbox during this time window only by contacting Salesforce Customer Support.

**Where:** This change applies to Lightning Experience in Developer, Developer Pro, Partial Copy, and Full sandboxes.

**When:** The ability to opt into a non-preview sandbox is available after the rollout of the Summer ’26 major release is complete.

**Why:** With a non-preview sandbox, you can continue testing changes in an environment that’s identical to your production org without potential issues from the next release upgrade.

**How:** Contact Salesforce Customer Support to enable this feature. After this feature is enabled, select **Request Non-Preview** to create or refresh a sandbox during a release transition.

#### See Also

- [_Salesforce Help_: What are Preview and Non-Preview Sandboxes?](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_preview.htm&type=5&language=en_US)
- [_Knowledge Article:_ Salesforce Sandbox Preview Instructions](https://help.salesforce.com/s/articleView?id=000391927&type=1&language=en_US)