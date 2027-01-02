---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbeebd4d293b74117a848694e1af357f112540b6587813d1f169e657947ab855
title: Header Removal
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/policies/header-removal-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/policies/header-removal-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a386d39280cbf942c3fd697c549dbfae821cf166dd3be3760f54e2f5404f7dd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Header Removal

## [](#1-1-3)1.1.3

**October 1, 2026**

### What’s New

- This release updates policy metadata only. There’s no functional change.

## [](#1-1-1)1.1.1

**May 26, 2022**

### [](#fixed-issues)Fixed issues

- Fix policy schema not allowing additional properties via REST API.

## [](#1-1-0)1.1.0

**May 17, 2022**

### [](#new-features-and-enhancements)New Features and Enhancements

- First Flex compatible Policy.
- Separated Policy Definition from Policy Implementation. Stronger validations applied to a given policy configuration.

## [](#1-0-3)1.0.3

**Apr 30, 2020**

### [](#minimum-mule-version)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Performance improvements are made to the header manipulation engine.

### [](#fixed-issues-2)Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of case-sensitivity:
    
    [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2). == 1.0.2

**Jul 12, 2019**

### [](#minimum-mule-version-2)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-3)New Features and Enhancements

- Several performance improvements were introduced in this release.

## [](#1-0-1)1.0.1

**Apr 26, 2019**

### [](#minimum-mule-version-3)Minimum Mule Version

**4.1.0**

### [](#new-features-and-enhancements-4)New Features and Enhancements

- Several performance improvements were introduced in this release.

## [](#1-0-0)1.0.0

**Mar 23, 2018**

### [](#minimum-mule-version-4)Minimum Mule Version

**4.1.0**

## [](#see-also)See Also

- [Header Injection Policy for Mule 4](https://docs.mulesoft.com/gateway/latest/policies-included-header-injection)
- [Header Removal Policy for Mule 4](https://docs.mulesoft.com/gateway/latest/policies-included-header-removal)
- [Known Issues](https://help.salesforce.com/s/issues)