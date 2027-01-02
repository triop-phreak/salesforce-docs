---
product: Release Notes
version: master
---

# Runtime Manager 2.9.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.9.2

_Jan 12, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager version 2.9.2.

### New Features and Enhancements

This release contains no new features.

### Changes in This Release

This release contains no feature changes.

### Fixed Issues

- Redeployment of application artifacts from the UI did not pass properties to the application
  correctly when only changing an artifact.

- Hybrid runtimes did not display the Splunk or ELK plugins tab in some scenarios.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes in this release.

## 2.9.0

_Dec 8, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager version 2.9.0.

### New Features and Enhancements

This release contains the following new feature:

- **Application Versioning**: This feature enables Runtime Fabric users to view the application
  deployment history, as well as a history of all changes made to deployed configurations. It also
  gives users an in-depth view of the cluster replica statuses. This feature is available only in
  the Runtime Manager UI and API for this release.

### Changes in This Release

This release contains no feature changes.

### Fixed Issues

- The issue where properties supplied through the UI were not propagated during restart of the
  application is fixed.

- Unable to pull application properties from Sandbox:
  `Target <ServerID> does not exist in your organization` is fixed.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

- Application versioning is compatible with all Runtime Fabric versions.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
