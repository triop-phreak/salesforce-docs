---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df01391488b972ddebf0312a219a6eab1c43fdac1764058d2030cff34b6de25d
title: Runtime Manager 2.10.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-2.10.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-2.10.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54c63570b19af3633058e9d4fce1606453e18c69437c74c3c6a21e0f6eedde8b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Runtime Manager 2.10.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.10.1

_Feb 16, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager version 2.10.1.

### New Features and Enhancements

This release contains no new features.

### Changes in This Release

This release contains no feature changes.

### Fixed Issues

- SE-9163: ARM REST Services returns "No application with the provided GAV could be retrieved from
  Exchange" when deploying app from Exchange to on-prem server

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes in this release.

## 2.10.0

_Jan 26, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager version 2.10.0.

### New Features and Enhancements

- New publicly signed certificates with two year expirations and an SHA256 signature algorithm for
  Root CA, Mule Manager, and Auth Proxy public endpoints.

### Changes in This Release

- Server Down and Up Alerts now trigger after a five second grace period to avoid Alert fatigue upon
  quick disconnections.

- Runtime Manager API v1 maximum limit increased from 50 items to 250 items.

- Faster, new react-based Runtime Manager servers UI with more consistency across the entire
  platform.

### Fixed Issues

- SE-10157: The issue where the Runtime Manager Alerts template included incorrect applications
  deep-link is fixed.

### Known Limitations and Workarounds

Use of new publicly signed certificates requires Agents version 2.2.0+ for Mule 4.x and 1.12.0+ for
Mule 3.x.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes in this release.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
