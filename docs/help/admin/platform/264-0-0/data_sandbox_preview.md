---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d19ac4e6bc847fc0ced6e689e4f314e71ffb450b14e769016c7b0130042f2d9
title: What are Preview and Non-Preview Sandboxes?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91e0a08274e8ef5fb326ad624792064da2d82b94b416bfe92bb2185be09a1c05
description: During the Salesforce major release transitions, sandboxes get upgraded on different timelines based on their release type. The two release types for sandboxes are preview and non-preview.
products:
  - Salesforce Platform
release: "264"
---
# What are Preview and Non-Preview Sandboxes?

During the Salesforce major release transitions, sandboxes get upgraded on different timelines based on their release type. The two release types for sandboxes are preview and non-preview.

## Preview Sandbox

A preview sandbox provides early access to new features and lets you test your configurations before the production upgrade. Preview sandboxes are upgraded approximately six weeks in advance of production orgs during every major release.

## Non-Preview Sandbox

Non-preview sandboxes are upgraded as the major release upgrade completes. With a non-preview sandbox, you can continue testing changes on an environment that’s identical to your production org without potential issues from an early upgrade to the next release. Use non-preview sandboxes when building new changes for your production org.

## View Preview and Non-Preview Sandboxes

To view which of your existing sandboxes are preview or non-preview, from Setup enter Sandboxes in the Quick Find box. Select **Sandboxes**, and then locate the Release Type column.

## Create a Preview or Non-Preview Sandbox

Between the completion of a major release upgrade and the start of the next release upgrade, we attempt to create preview sandboxes by default when you create or refresh a sandbox. To create non-preview sandboxes during the transition between major releases, contact Salesforce Customer Support to enable this functionality. When this functionality is enabled, you create a non-preview sandbox by selecting **Request Non-Preview** when you create or refresh a sandbox during a release transition.

See [Salesforce Sandbox Preview Instructions](https://help.salesforce.com/s/articleView?id=000357271&language=en_US&type=1) in Salesforce Help for more information on release transitions and timelines.