---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 64bda9c6e41cdb2ef5f45290e6a6e26716aa3a3a6983c203de6c008f578de63a
title: Anypoint Visualizer Release Notes - 2020
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/visualizer/anypoint-visualizer-release-notes-2020.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/visualizer/anypoint-visualizer-release-notes-2020
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6fb2ca2b3deb65a37d2d3b42b1db7884a49746c6a96f199b7604523bb8ec2f75
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Visualizer Release Notes - 2020

## [](#may-20-2020)May 20, 2020

### [](#new-feature)New Feature

You can now access the Troubleshooting visualization for an app in the **Application Network** section of the **Built-In Dashboards** page in Anypoint Monitoring. The **Application Network** section enables you to view direct callers and callees for a single app for the most recent seven days.

## [](#april-20-2020)April 20, 2020

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">IE 11 is not supported in Anypoint Visualizer.</td></tr></tbody></table>

### [](#enhancements)Enhancements

If you are using Mule version 4.x released on April 7, 2020 or later, header injection is now enabled by default. For more information on how this change affects connection-level metrics compatibility, see [Supported Connection-Level Metrics](https://docs.mulesoft.com/visualizer/connection-metrics-compatibility).

## [](#january-28-2020)January 28, 2020

### [](#new-features-and-enhancements)New Features and Enhancements

- Anypoint Visualizer is redesigned to host three use case-specific visualizations (Architecture, Troubleshooting, and Policy). You can open your defined views in each of these contexts to see different metadata for each of your services.
- Anypoint Visualizer now provides the Policy visualization. This visualization shows the relationships between your Mule app deployments and the APIs they are implementing. It has an overview mode that shows all of the policies applied to your APIs, and a compliance mode in which you can select individual policies from a list and see which APIs are compliant or noncompliant through visual indicators in the canvas.

### [](#known-limitations)Known Limitations

If you are using Runtime Fabric, the Policy visualization is not yet supported.

## [](#see-also)See Also

- [Troubleshooting App Visualization](https://docs.mulesoft.com/visualizer/troubleshooting-visualization)
- [Known Issues](https://help.salesforce.com/s/issues)