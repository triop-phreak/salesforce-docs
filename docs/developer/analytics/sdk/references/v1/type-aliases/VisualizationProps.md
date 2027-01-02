---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ea38b070d13f0370eb229096ce2d71fb021b5a3e759b9932c5814a3e8749b0
title: "Type Alias: VisualizationProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/VisualizationProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/VisualizationProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd23042742f6f3995c93247a1057bd727a2b2192598254396657ac5f9ca1924c
products:
  - Tableau Next
---
# Type Alias: VisualizationProps

> **VisualizationProps**: `ComponentProps` & `object`

Defines the properties for a visualization component.

In multi org scenarios, always specify the `orgUrl` property to indicate which org the visualization exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).
