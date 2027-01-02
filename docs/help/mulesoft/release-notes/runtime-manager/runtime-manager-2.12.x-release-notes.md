---
product: Release Notes
version: master
---

# Runtime Manager 2.12.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.12.0

August 24, 2019

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager version 2.12.0.

### New Features and Enhancements

There are no new features or enhancements in this release.

### Changes in This Release

- Atomic schedulers modifications: For Runtime Manager agent versions later than 1.14.0 and 2.4.0,
  the Control Plane modifies schedulers' settings atomically so that other schedulers deployed to
  the same Mule runtime engine are not triggered.

- Alerts Pages rewritten for faster performance and consistent experience across Runtime Manager.

- Show unexpected deployment error in application details page for Runtime Fabric deployments.

### Fixed Issues

- SE-11959: Fixed incorrect Audit Logs **Environment** column for Runtime Fabric deployments

- SE-12150: Added descriptive tooltip on restriction for **Deploy Application** button that is
  disabled in DESIGN environments

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes in this release.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
