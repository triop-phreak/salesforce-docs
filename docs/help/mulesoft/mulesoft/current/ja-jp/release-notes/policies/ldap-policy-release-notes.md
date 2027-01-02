---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c33105fdcb2e6c6263215f528f5d4cb577991c1d47478b9d5a0c0c3b5959411
title: Basic Authentication - LDAP
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/policies/ldap-policy-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/policies/ldap-policy-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 46f7665ada21fad05d50e066e3fe52c3743ad73e129304be02c329f25a93341e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Basic Authentication - LDAP

## [](#1-4-2)1.4.2

**October 1, 2026**

### What’s New

- This release updates policy metadata only. There’s no functional change.

## [](#1-4-0)1.4.0

**July 29, 2022**

### What’s New

- The policy definition and policy implementation file are now separate. This enables stronger validations for policy configuration parameters.

## [](#1-3-1)1.3.1

**Apr 30, 2020**

### [](#minimum-mule-version)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements)New Features and Enhancements

- Error handling responses revised for WSDL APIs to be compliant with SOAP 1.1 and 1.2.
- Performance improvements are introduced to the header manipulation engine.

### [](#fixed-issues)Fixed issues

- After a policy was applied, HTTP headers did not follow the RFC 2616 requirement of case-sensitivity:
    
    [https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2](https://www.w3.org/Protocols/rfc2616/rfc2616-sec4.html#sec4.2).

## [](#1-3-0)1.3.0

**Jul 26, 2019**

### [](#minimum-mule-version-2)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Several performance improvements are introduced in this release.
- Improved error handling for LDAP server validation errors and user authentication errors with appropriate error messages. The application generated a 401 error for both LDAP server authentication problems and incorrect user credentials provided by the user. The application now generates error 500 for LDAP server authentication errors. When incorrect user credentials are provided, error 401 is generated.

### [](#known-issues)Known Issues

- An error occurs in Mule versions v4.1.1, v4.1.2, 4,1,3 and 4.1.4 when a policy is deployed to applications that have the mule-secure-configuration-property-module plugin configured. To resolve this issue, upgrade the specified plugin in the application to version 1.1.0.

## [](#1-2-0)1.2.0

**Apr 26, 2019**

### [](#minimum-mule-version-3)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-3)New Features and Enhancements

- Introduced support to encrypt sensitive information related to the policy. The Runtime version must be properly configured and must support encryption. Encryption is supported starting with Mule Runtime v4.2.0.
- Several performance improvements are introduced.
- Reduced policy weight.

### [](#known-issues-2)Known Issues

- An error occurs in Mule versions v4.1.1, v4.1.2, 4,1,3 and 4.1.4 when a policy is deployed to applications that have the mule-secure-configuration-property-module plugin configured. To resolve this issue, upgrade the specified plugin in the application to version 1.1.0.

### [](#fixed-issues-2)Fixed Issues

When a WSDL proxy received an empty payload, or an invalid XML, an ExpressionRuntimeException error was generated. This issue is now resolved.

## [](#1-1-1)1.1.1

**Jun 25, 2018**

### [](#minimum-mule-version-4)Minimum Mule Version

**Mule 4.1.0**

### [](#new-features-and-enhancements-4)New Features and Enhancements

Added `violationCategory` in the YAML configuration for Feedback Loop.

## [](#1-1-0)1.1.0

**Jan 25, 2018**

### [](#minimum-mule-version-5)Minimum Mule Version

**4.0.0**

### [](#new-features-and-enhancements-5)New Features and Enhancements

- Added subtree search scope.
- Reduced error-handling verbosity in templates.

### [](#fixed-issues-3)Fixed Issues

- Improved error message verbiage for the invalid server scheme error.
- When an Authorization header is malformed, a 500 status code was returned instead of 401. This issue is now resolved.

## [](#1-0-0)1.0.0

**Nov 17, 2017**

### [](#minimum-mule-version-6)Minimum Mule Version

**4.0.0**

## [](#see-also)See Also

- [LDAP Policy for Mule 4](https://docs.mulesoft.com/gateway/latest/policies-included-basic-auth-ldap)
- [Known Issues](https://help.salesforce.com/s/issues)