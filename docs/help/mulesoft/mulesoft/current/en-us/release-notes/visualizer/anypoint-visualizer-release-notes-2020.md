---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d97f45adadc2a3d7ebeb75a3ac2d7537a0c45f3b80b4ffaed79ee0c0512d69f9
title: Anypoint Visualizer Release Notes - 2020
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/visualizer/anypoint-visualizer-release-notes-2020.md
canonical_url: https://docs.mulesoft.com/release-notes/visualizer/anypoint-visualizer-release-notes-2020
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d36cb8d12a7575dde8ca9df772385230ab10807ee19e336c67c2b7ab5239d32e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Visualizer Release Notes - 2020

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## May 20, 2020

### New Feature

You can now access the Troubleshooting visualization for an app in the **Application Network**
section of the **Built-In Dashboards** page in Anypoint Monitoring. The **Application Network**
section enables you to view direct callers and callees for a single app for the most recent seven
days.

## April 20, 2020

> [!NOTE] IE 11 is not supported in Anypoint Visualizer.

### Enhancements

If you are using Mule version 4.x released on April 7, 2020 or later, header injection is now
enabled by default. For more information on how this change affects connection-level metrics
compatibility, see
[Supported Connection-Level Metrics](https://docs.mulesoft.com/visualizer/connection-metrics-compatibility).

## January 28, 2020

### New Features and Enhancements

- Anypoint Visualizer is redesigned to host three use case-specific visualizations (Architecture,
  Troubleshooting, and Policy). You can open your defined views in each of these contexts to see
  different metadata for each of your services.

- Anypoint Visualizer now provides the Policy visualization. This visualization shows the
  relationships between your Mule app deployments and the APIs they are implementing. It has an
  overview mode that shows all of the policies applied to your APIs, and a compliance mode in which
  you can select individual policies from a list and see which APIs are compliant or noncompliant
  through visual indicators in the canvas.

### Known Limitations

If you are using Runtime Fabric, the Policy visualization is not yet supported.

## See Also

- [Troubleshooting App Visualization](https://docs.mulesoft.com/visualizer/troubleshooting-visualization)

- [Known Issues](https://help.salesforce.com/s/issues)
