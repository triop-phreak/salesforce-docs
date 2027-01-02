---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8656d96c00ace968eaf488377d36bd4e8e832477a5ae337e3f5744607b8d38d
title: Anypoint Visualizer Release Notes - 2018
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/visualizer/anypoint-visualizer-release-notes-2018.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/visualizer/anypoint-visualizer-release-notes-2018
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 94fdcd7d779e0f2b0cd2657f9ef8201a1678a1d9307bf486cb097d9d292565e9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Visualizer Release Notes - 2018

## [](#december-15-2018)December 15, 2018

Version 2.0.0

### [](#new-features-and-enhancements)New Features and Enhancements

- Added support for applications running in standalone Mule runtime engines.  
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">This capability is being released incrementally.</td></tr></tbody></table>
- Added the ability to select multiple nodes on the Visualizer canvas so you can apply layers and tags to all selected nodes at once.

### [](#known-issues)Known Issues

- Standalone Mule runtime engines do not support HTTP calls using IP addresses instead of DNS names.
- When an application deployed to a standalone Mule runtime engine calls a CloudHub application, an extra edge is displayed. This issue is fixed in the `-AM` runtime only.

## [](#november-27-2018)November 27, 2018

Version: 1.7.0

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Side Panel
    
    - Added the ability to add tags to services using the UI or properties
    - Moved layer assignment from the **Details** panel to the **Customization** panel
    - Added filtering by tags
    - Added **Include related services** button to the **Services** filter

## [](#november-13-2018)November 13, 2018

Version: 1.6.0

### [](#new-features-and-enhancements-3)New Features and Enhancements

- Side Panel
    
    - Added filtering by environments and services (nodes)

### [](#fixed-issues)Fixed Issues

- Dashboard button in side panel links to appropriate monitoring dashboard

## [](#november-1-2018)November 1, 2018

Version: 1.5.0

### [](#new-features-and-enhancements-4)New Features and Enhancements

- View
    
    - Added new text field to allow searching for nodes (services).
    - Added dimming functionality for when service is selected. Clicked node and its dependencies will show and other services will be grayed out.

## [](#october-3-2018)October 3, 2018

Version: 1.3.1

### [](#new-features-and-enhancements-5)New Features and Enhancements

- Side Panel
    
    - Added links to Anypoint Monitoring dashboard and logs page (for premium users only) for selected nodes.
    - Added a warning message to nodes that cannot be customized by user because of lack of permissions.

## [](#september-28-2018)September 28, 2018

Version: 1.3.0

### [](#new-features-and-enhancements-6)New Features and Enhancements

- Side Panel
    
    - Added API/Application monitoring metrics for selected node.
    - Added embedded chart from Anypoint Monitoring for selected node.
- View
    
    - In-line metrics displayed for the selected node.
    - Drop-down to choose metric and time frame.
    - Improved color themes.
- Permissions
    
    - Removed the **Visualizer** viewer permission. Starting this release, Anypoint Visualizer uses the **CloudHub Application Read** permission to display which applications should be shown.

### [](#fixed-issues-2)Fixed Issues

- Environments with legacy Id value are shown in the environment selector

## [](#september-5-2018)September 5, 2018

Version: 1.2.0

### [](#new-features-and-enhancements-7)New Features and Enhancements

- Side Panel
    
    - Removed "Highlight most depended-on nodes" checkbox.
- View
    
    - Updated "Inbound connections" legend appearance.
    - Updated color themes.

## [](#august-21-2018)August 21, 2018

Version: 1.1.0

### [](#new-features-and-enhancements-8)New Features and Enhancements

- Improved node layout to minimize crossing arrows.
- Environment selector aligned to platform-level business group user experience.

### [](#fixed-issues-3)Fixed Issues

- Allow special characters as node names
- Incorrect Node positioning in special circumstances

## [](#july-27-2018)July 27, 2018

Version: 1.0.2

### [](#new-features-and-enhancements-9)New Features and Enhancements

- Changes to how permissions are managed
    
    - Users can only see the environments in which they have Runtime Manager Read applications permission, or the administrator role.
    - Users can only see the business groups that they have access to, and at least have one environment where they have view permissions.
- Layers
    
    - Collapsed layers maintain the width of the canvas view

### [](#fixed-issues-4)Fixed Issues

- Invalid dependency detected when using mule gateways
- When using a Mule 4 application the flow validation component was shown as a dependency.

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

## [](#june-30-2018)June 30, 2018

Version: 1.0.0

### [](#new-features-and-enhancements-10)New Features and Enhancements

This is the initial release of Anypoint Visualizer. Anypoint Visualizer provides a graphical representation of the APIs, and Mule applications, and third-party systems within your application network.

See [Anypoint Visualizer](https://docs.mulesoft.com/visualizer/) for more information.

### [](#changes-in-this-release)Changes in This Release

This release contains no feature changes.

### [](#fixed-issues-5)Fixed Issues

There are no fixed issues in this release.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

To use Anypoint Visualizer, you must deploy you application to a supported version of Mule Runtime on CloudHub.

### [](#compatibility-notes)Compatibility Notes

Anypoint Visualizer supports the following Mule runtimes running on CloudHub:

- Mule Runtime, version 3.9.x
- Mule Runtime, version 4.1.2

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Applications using supported runtimes before June 30th, will have to update the runtime, which can be done with 0-downtime for CloudHub applications, APIs and proxies.</td></tr></tbody></table>

## [](#see-also)See Also

- [Troubleshooting App Visualization](https://docs.mulesoft.com/visualizer/troubleshooting-visualization)
- [Known Issues](https://help.salesforce.com/s/issues)