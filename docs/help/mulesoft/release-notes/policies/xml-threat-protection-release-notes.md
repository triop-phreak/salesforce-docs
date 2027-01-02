---
product: Release Notes
version: master
keywords: mule, xml, threat, protection, policy, release notes
---

# XML Threat Protection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.2.2

**October 1, 2026**

### What’s New

- This release updates policy metadata only. There’s no functional change.

## 1.2.0

**February 07, 2024**

### What’s New

- The policy definition and policy implementation file are now separate. This enables stronger
  validations for policy configuration parameters.

## 1.1.4

**Apr 30, 2020**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Error handling responses revised for WSDL APIs to be compliant with SOAP 1.1 and 1.2.

- Performance improvements are introduced to the header manipulation engine.

### Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of
  case-sensitivity:

  [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).

## 1.1.3

**Jul 24, 2019**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Several performance improvements were introduced in this release.

## 1.1.2

**Apr 26, 2019**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Performance improvements.

## 1.1.1

**Jun 25, 2018**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Added `violationCategory` in the YAML configuration for Feedback Loop.

## 1.1.0

**Jan 25, 2018**

### Minimum Mule Version

**4.1.0**

### New Features and Enhancements

- Reduced error-handling verbosity in templates.

### Fixed Issues

- Fixed `ExpressionRuntimeException` error when a WSDL proxy receives an empty payload, or an
  invalid XML.

## 1.0.0

**Nov 13, 2017**

### Minimum Mule Version

**4.0.0**

## See Also

- [XML Threat Protection for Mule 4](../../mule-gateway/policies-included-xml-threat-protection)

- [Known Issues](https://help.salesforce.com/s/issues)
