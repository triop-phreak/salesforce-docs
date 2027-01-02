---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0bc2a9fadb2755e1fe0ab707e364282e227ba8be494d123d7fe84aaefe89af9f
title: Detokenization
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/policies/detokenization-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/policies/detokenization-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 468ff52823a7124630d123e3986c44978933d036184e6360bbf2058470a8c6f1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: mule, detokenization, policy, release notes
---

# Detokenization

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] This policy uses the legacy unified policy model. Therefore, the policy does not have
> implementation release notes in API Manager and all release notes are provided here.

## 1.2.1

**August 6, 2024**

### Minimum Mule Version

**Mule 4.1.0**

### What’s New

- Updated third party dependencies.

## 1.2.0

**February 07, 2024**

### Minimum Mule Version

**Mule 4.1.0**

### What’s New

- This policy is now compatible with Java 17 for Mule runtime versions 4.6.0 or later.

## 1.1.2

**January 06, 2021**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Added OAS 3.0 code snippet in the policy YAML file.

- Improved error handling for WSDL APIs.

## 1.1.1

**Apr 30, 2020**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Error handling responses revised for WSDL APIs to be compliant with SOAP 1.1 and 1.2.

- Performance improvements are made to the header manipulation engine.

- Detokenization support is now provided for the `text/xml` and `application/soap+xml` payloads.

### Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of
  case-sensitivity:

  [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).

## 1.1.0

**Mar 20, 2019**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- Improved performance in header manipulation.

### Fixed Issues

- Fixed error that caused the policy to apply the configuration in the response incorrectly.

## 1.0.0

**Jan 30, 2019**

### Minimum Mule Version

**4.1.1**

## See Also

- [Detokenization Policy for Mule 4](https://docs.mulesoft.com/mule-gateway/policies-included-detokenization)

- [Known Issues](https://help.salesforce.com/s/issues)
