---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7ee3c1f41552c6884d8165e3f4c395ff866c172738cc07f131a6c34784529000
title: Runtime Manager 2.10.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.10.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.10.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c45033e82fe58b6e3f1662fe611764458dcc06817914a4d08e8c8bc69049010c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.10.x Release Notes

## [](#2-10-1)2.10.1

_Feb 16, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager version 2.10.1.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features.

### [](#changes-in-this-release)Changes in This Release

This release contains no feature changes.

### [](#fixed-issues)Fixed Issues

- SE-9163: ARM REST Services returns "No application with the provided GAV could be retrieved from Exchange" when deploying app from Exchange to on-prem server

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes)Compatibility Notes

There are no compatibility notes in this release.

## [](#2-10-0)2.10.0

_Jan 26, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager version 2.10.0.

### [](#new-features-and-enhancements-2)New Features and Enhancements

- New publicly signed certificates with two year expirations and an SHA256 signature algorithm for Root CA, Mule Manager, and Auth Proxy public endpoints.

### [](#changes-in-this-release-2)Changes in This Release

- Server Down and Up Alerts now trigger after a five second grace period to avoid Alert fatigue upon quick disconnections.
- Runtime Manager API v1 maximum limit increased from 50 items to 250 items.
- Faster, new react-based Runtime Manager servers UI with more consistency across the entire platform.

### [](#fixed-issues-2)Fixed Issues

- SE-10157: The issue where the Runtime Manager Alerts template included incorrect applications deep-link is fixed.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

Use of new publicly signed certificates requires Agents version 2.2.0+ for Mule 4.x and 1.12.0+ for Mule 3.x.

### [](#upgrade-requirements-2)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-2)Compatibility Notes

There are no compatibility notes in this release.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)