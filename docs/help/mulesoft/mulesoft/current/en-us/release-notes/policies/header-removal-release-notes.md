---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 66a0fbef96cb8d4793adb4f84e5abe7867118e7b354d8dc806f2a3b70ad4e5e9
title: Header Removal
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/policies/header-removal-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/policies/header-removal-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16e80bc9cd703f769b3c3f0e0ff20326e863dec7e6a9af0bc5f35ab53cffc473
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: mule, header, removal, policy, release notes
---

# Header Removal

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.1.3

**October 1, 2026**

### What’s New

- This release updates policy metadata only. There’s no functional change.

## 1.1.1

**May 26, 2022**

### Fixed issues

- Fix policy schema not allowing additional properties via REST API.

## 1.1.0

**May 17, 2022**

### New Features and Enhancements

- First Flex compatible Policy.

- Separated Policy Definition from Policy Implementation. Stronger validations applied to a given
  policy configuration.

## 1.0.3

**Apr 30, 2020**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Performance improvements are made to the header manipulation engine.

### Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of
  case-sensitivity:

  [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).
  == 1.0.2

**Jul 12, 2019**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Several performance improvements were introduced in this release.

## 1.0.1

**Apr 26, 2019**

### Minimum Mule Version

**4.1.0**

### New Features and Enhancements

- Several performance improvements were introduced in this release.

## 1.0.0

**Mar 23, 2018**

### Minimum Mule Version

**4.1.0**

## See Also

- [Header Injection Policy for Mule 4](https://docs.mulesoft.com/gateway/latest/policies-included-header-injection)

- [Header Removal Policy for Mule 4](https://docs.mulesoft.com/gateway/latest/policies-included-header-removal)

- [Known Issues](https://help.salesforce.com/s/issues)
