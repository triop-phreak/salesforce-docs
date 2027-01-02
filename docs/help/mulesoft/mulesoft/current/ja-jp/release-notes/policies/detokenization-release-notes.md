---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fc260b752ff10e6ade084b46893f83fb3a0467fdfee0890b6a05f0402366658
title: Detokenization
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/policies/detokenization-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/policies/detokenization-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f5ed253e51587eaa7d1fff0986c153bc2efe0e57582789d996ba95800793507b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Detokenization

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">This policy uses the legacy unified policy model. Therefore, the policy does not have implementation release notes in API Manager and all release notes are provided here.</td></tr></tbody></table>

## [](#1-2-1)1.2.1

**August 6, 2024**

### [](#minimum-mule-version)Minimum Mule Version

**Mule 4.1.0**

### What’s New

- Updated third party dependencies.

## [](#1-2-0)1.2.0

**February 07, 2024**

### [](#minimum-mule-version-2)Minimum Mule Version

**Mule 4.1.0**

### What’s New

- This policy is now compatible with Java 17 for Mule runtime versions 4.6.0 or later.

## [](#1-1-2)1.1.2

**January 06, 2021**

### [](#minimum-mule-version-3)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements)New Features and Enhancements

- Added OAS 3.0 code snippet in the policy YAML file.
- Improved error handling for WSDL APIs.

## [](#1-1-1)1.1.1

**Apr 30, 2020**

### [](#minimum-mule-version-4)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Error handling responses revised for WSDL APIs to be compliant with SOAP 1.1 and 1.2.
- Performance improvements are made to the header manipulation engine.
- Detokenization support is now provided for the `text/xml` and `application/soap+xml` payloads.

### [](#fixed-issues)Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of case-sensitivity:
    
    [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).

## [](#1-1-0)1.1.0

**Mar 20, 2019**

### [](#minimum-mule-version-5)Minimum Mule Version

**Mule 4.1.1**

### [](#new-features-and-enhancements-3)New Features and Enhancements

- Improved performance in header manipulation.

### [](#fixed-issues-2)Fixed Issues

- Fixed error that caused the policy to apply the configuration in the response incorrectly.

## [](#1-0-0)1.0.0

**Jan 30, 2019**

### [](#minimum-mule-version-6)Minimum Mule Version

**4.1.1**

## [](#see-also)See Also

- [Detokenization Policy for Mule 4](#api-manager::policy-mule4-detokenization.adoc)
- [Known Issues](https://help.salesforce.com/s/issues)