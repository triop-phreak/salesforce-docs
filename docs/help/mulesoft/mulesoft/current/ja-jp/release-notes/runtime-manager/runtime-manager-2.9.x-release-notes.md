---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8673f1f2b46baa7900e07778f001c3ca05064aa55b5bdfcf12a8a56724e1ccde
title: Runtime Manager 2.9.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.9.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.9.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66ceeac18384bdc6333fc7ef6e58bfcf95f8b9132eadbc63b3bcbef936c385ff
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.9.x Release Notes

## [](#2-9-2)2.9.2

_Jan 12, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager version 2.9.2.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features.

### [](#changes-in-this-release)Changes in This Release

This release contains no feature changes.

### [](#fixed-issues)Fixed Issues

- Redeployment of application artifacts from the UI did not pass properties to the application correctly when only changing an artifact.
- Hybrid runtimes did not display the Splunk or ELK plugins tab in some scenarios.

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes)Compatibility Notes

There are no compatibility notes in this release.

## [](#2-9-0)2.9.0

_Dec 8, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager version 2.9.0.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains the following new feature:

- **Application Versioning**: This feature enables Runtime Fabric users to view the application deployment history, as well as a history of all changes made to deployed configurations. It also gives users an in-depth view of the cluster replica statuses. This feature is available only in the Runtime Manager UI and API for this release.

### [](#changes-in-this-release-2)Changes in This Release

This release contains no feature changes.

### [](#fixed-issues-2)Fixed Issues

- The issue where properties supplied through the UI were not propagated during restart of the application is fixed.
- Unable to pull application properties from Sandbox: `Target <ServerID> does not exist in your organization` is fixed.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-2)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-2)Compatibility Notes

- Application versioning is compatible with all Runtime Fabric versions.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)