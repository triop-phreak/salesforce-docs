---
product: Release Notes
version: master
---

# Anypoint Runtime Manager Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager.

## August 2021

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Fixed a UI issue that caused the <strong>Use persistent object store</strong> checkbox to be deselected when applying changes.</p></td><td><p>SE-21862</p></td></tr><tr><td><p>Fixed a UI issue in which the <strong>Edit Application</strong> page for Anypoint Runtime Fabric applications was not loading properly on slow networks, causing fields to return to default values.</p></td><td><p>SE-21967</p></td></tr></tbody></table>

## June 2021

### What’s New

- When deploying new apps or redeploying existing apps to Anypoint Runtime Fabric, Runtime Manager
  now selects the latest date patch of the Mule runtime version, if applicable, by default.

  During the grace period, you can select earlier date patches until they are no longer available.
  If you select an earlier date patch, and make any subsequent changes to that application, you
  might be required to update it to a later date patch.

  For more information, see
  [Mule Runtime Patch Updates for Runtime Fabric](../../runtime-fabric/latest/runtime-patch-updates).

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
