---
product: Release Notes
version: master
---

# DevKit Migration Tool (DMT) Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The DMT enables the migration of a connector built with DevKit that runs on Mule 3.x to a Mule 4 SDK
compatible project.

## 1.0.0

**May 18, 2018**

### New Features and Enhancements

None

### Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file in connectors that override
  it.

### Upgrade Requirements

None

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>DEVKIT-2260</p></div></div></td><td><div><div><p>DMT should fail gracefully when Restcall annotations &amp; Soap Connect are used</p></div></div></td></tr></tbody></table>

## 0.9.1

**April 17, 2018**

### New Features and Enhancements

None

### Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file of Connectors that overrides
  it.

### Upgrade Requirements

None

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div></div></td><td><div><div><p>DMT beta fails when DevKit plugin is redefined in the extension POM</p></div></div></td></tr><tr><td><div><div><p>DEVKIT-2257</p></div></div></td><td><div><div><p>DMT: Migrate BulkOperationResult</p></div></div></td></tr><tr><td><div><div><p>DEVKIT-2258</p></div></div></td><td><div><div><p>DMT: @Transformer is not being replaced/migrated</p></div></div></td></tr><tr><td><div><div><p>DEVKIT-2259</p></div></div></td><td><div><div><p>DMT: Replace processor XMLTypes output for InputStream</p></div></div></td></tr></tbody></table>

## 0.9.0

**Mar 26, 2018**

### New Features and Enhancements

Supports:

- Processors

- Sources

- Connection Management

- Configurations

- Paged Processors

- Metadata (MetaData Objects are not migrated, manual migration to the MetadataTypes is required)

- OAuth 2

- Display Annotations

- OnException Handlers

### Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file in connectors that override
  it.

### Upgrade Requirements

None

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
