---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22c5a1edddd0e23aea094116975b09aee3963e953b2f4fae8a79e4fffa50f2fe
title: Runtime Manager 2.12.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.12.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.12.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5fff5d083383f7e16521473be347477558eb160b627698af764c69b80e49be5
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.12.x Release Notes

## [](#2-12-0)2.12.0

August 24, 2019

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager version 2.12.0.

### [](#new-features-and-enhancements)New Features and Enhancements

There are no new features or enhancements in this release.

### [](#changes-in-this-release)Changes in This Release

- Atomic schedulers modifications: For Runtime Manager agent versions later than 1.14.0 and 2.4.0, the Control Plane modifies schedulers' settings atomically so that other schedulers deployed to the same Mule runtime engine are not triggered.
- Alerts Pages rewritten for faster performance and consistent experience across Runtime Manager.
- Show unexpected deployment error in application details page for Runtime Fabric deployments.

### [](#fixed-issues)Fixed Issues

- SE-11959: Fixed incorrect Audit Logs **Environment** column for Runtime Fabric deployments
- SE-12150: Added descriptive tooltip on restriction for **Deploy Application** button that is disabled in DESIGN environments

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes)Compatibility Notes

There are no compatibility notes in this release.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)