---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65401b3b25cbfa58afdb054677519d7f73a20872e74ccef0d5d82085a88ec91a
title: Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_security_enforcement_levels_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 347d7cbf23c0a55a3612697dd5f2f437d154c16b5d333656104b2ac4072e3a9a
description: Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.
products:
  - Omnistudio
release: "264"
---
# Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages

Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.

Salesforce also turns on some required designer checks by default.

## Runtime Enhanced Security (RuntimeEnhancedSecurity)

When set to `true`, this flag tightens the security for your Omnistudio implementations. We recommend that you set the flag to `true` so that the runtime enhanced security is enforced.

Applies baseline checks that validate input, encode content before it's displayed, and limit where Omnistudio sends session tokens and accepts browser messages from, including messages to the OmniAnalytics tracking manager. The checks apply to all user types, including guest and authenticated users.

These checks are unlikely to change how correctly configured components behave, so run a quick test in a sandbox before you turn on the flag. If you use OmniAnalytics web tracking, check that your script URLs use HTTPS.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

## Runtime Strict Security (RuntimeStrictSecurity)

When set to `true`, this flag tightens the security for your Omnistudio implementations. We recommend that you set the flag to `true` so that the runtime strict security is enforced.

Applies stricter checks for object access, field-level security, record sharing, and Apex class permissions across Omniscripts, Flexcards, Vlocity Cards, Integration Procedures, and Data Mappers. In Flexcards and Vlocity Cards, the checks cover Web REST, Named Credential REST, and Query and Search data sources. In Omniscripts, they cover HTTP Actions, File and Image elements, PDF Actions, and remote actions that use continuation. They also cover Omnistudio REST endpoints, child Integration Procedures and Data Mappers, and Data Mapper Loads. Restricts callouts to approved web endpoints and Named Credentials, and requires an Omnistudio permission set license for Omnistudio REST endpoints. The checks apply to all user types, including guest and authenticated users.

These checks can change how existing components behave. Some users might need more object, field, or record access, Apex class access, or an Omnistudio permission set license. Some configurations might need allowlist entries for web endpoints, Named Credentials, or objects. Turn on the flag in a sandbox first, and test thoroughly before you turn on the flag in production. For more information, see [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

Besides the checks that these flags control, Salesforce turned on some required security checks by default. These checks make sure that the designers respect each builder's object and field permissions, validate the input that Omnistudio uses to build queries, and accept browser messages only from trusted sources. You don't need to do anything.

To learn more about how to turn on security checks, see [Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5 "Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.").

#### See Also

- [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.")
- [Component Assessment Security Tool for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")