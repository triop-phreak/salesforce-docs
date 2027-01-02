---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e5c689892178c0a4c855670655ae248e7f30ac515f0b7d389125b9a8a5e96fd
title: XML Threat Protection
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/policies/xml-threat-protection-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/policies/xml-threat-protection-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c606bc52fef4e3e24f6c631668084537ef4600cd31d048965c4d5cffde7dacbf
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# XML Threat Protection

## [](#1-2-2)1.2.2

**October 1, 2026**

### What’s New

- This release updates policy metadata only. There’s no functional change.

## [](#1-2-0)1.2.0

**February 07, 2024**

### What’s New

- The policy definition and policy implementation file are now separate. This enables stronger validations for policy configuration parameters.

## [](#1-1-4)1.1.4

**Apr 30, 2020**

### [](#minimum-mule-version)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements)New Features and Enhancements

- Error handling responses revised for WSDL APIs to be compliant with SOAP 1.1 and 1.2.
- Performance improvements are introduced to the header manipulation engine.

### [](#fixed-issues)Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of case-sensitivity:
    
    [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).

## [](#1-1-3)1.1.3

**Jul 24, 2019**

### [](#minimum-mule-version-2)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Several performance improvements were introduced in this release.

## [](#1-1-2)1.1.2

**Apr 26, 2019**

### [](#minimum-mule-version-3)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-3)New Features and Enhancements

- Performance improvements.

## [](#1-1-1)1.1.1

**Jun 25, 2018**

### [](#minimum-mule-version-4)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-4)New Features and Enhancements

- Added `violationCategory` in the YAML configuration for Feedback Loop.

## [](#1-1-0)1.1.0

**Jan 25, 2018**

### [](#minimum-mule-version-5)Minimum Mule Version

**4.1.0**

### [](#new-features-and-enhancements-5)New Features and Enhancements

- Reduced error-handling verbosity in templates.

### [](#fixed-issues-2)Fixed Issues

- Fixed `ExpressionRuntimeException` error when a WSDL proxy receives an empty payload, or an invalid XML.

## [](#1-0-0)1.0.0

**Nov 13, 2017**

### [](#minimum-mule-version-6)Minimum Mule Version

**4.0.0**

## [](#see-also)See Also

- [XML Threat Protection for Mule 4](#api-manager::apply-configure-xml-threat-task.adoc)
- [Known Issues](https://help.salesforce.com/s/issues)