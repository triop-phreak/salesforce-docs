---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 797b87a906f8c2d4c88bc3bf916a4f5752758667d7d067f4aa880207bc7b82a3
title: Omnistudio Security Enforcement Levels for Runtime and Designers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_security_enforcement_levels.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edf41d6136194e22555f37579dec803374f51cf11911799a501c0b496b7e5d7f
description: Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Security Enforcement Levels for Runtime and Designers

Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.

Salesforce also turns on some designer security checks by default.

## Runtime Enhanced Security (RuntimeEnhancedSecurity)

When set to `true`, this flag tightens the security for your Omnistudio implementations. We recommend that you set the flag to `true` so that the runtime enhanced security is enforced.

Applies baseline checks to how Omnistudio components query data, read component definitions, and connect to external systems. These checks include validation of the queries that Omniscripts, Flexcards, Integration Procedures, and Data Mappers run, access checks when components read Omnistudio component definitions, and tighter controls on callouts to external systems. The checks apply to all user types, including guest and authenticated users.

These checks are unlikely to change how configured components behave, so turn on the flag in a sandbox, run a quick test, and then turn on the flag in production.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

## Runtime Strict Security (RuntimeStrictSecurity)

When set to `true`, this flag tightens the security for your Omnistudio implementations. We recommend that you set the flag to `true` so that the runtime strict security is enforced.

Applies stricter checks for object access, field-level security, record sharing, and required permissions across Omniscripts, Flexcards, Integration Procedures, and Data Mappers. In Flexcards, the checks cover Web, REST, and SOQL data sources. In Omniscripts, they cover HTTP Actions, Knowledge articles, Edit Blocks, PDF Actions, and Type Ahead Blocks. In Integration Procedures and Data Mappers, they cover HTTP Actions, actions in flows and Agentforce, child Integration Procedures and Data Mappers, Connect API calls, and Data Mapper Loads. Restricts callouts to approved hosts, and to Named Credential callouts that match a rule for the credential, method, and path, and validates the size and content of requests and responses. The checks apply to all user types, including guest and authenticated users.

These checks can change how existing components behave. Some users might need more object, field, or record access, and some configurations might need Remote Site Settings, Named Credential callout rules, allowlist entries, or updated SOQL queries. Turn on the flag in a sandbox first, and test thoroughly before you turn on the flag in production. For more information, see [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

## Runtime Security Updates (RuntimeSecurityUpdates)

When set to `true`, this flag tightens the security for your Omnistudio implementations. We recommend that you set the flag to `true` so that the runtime security updates are enforced.

Restricts callouts from Omniscript HTTP Actions to Named Credential callouts that match a rule for the credential, method, and path in the `NamedCredentialCalloutAllowlist` setting for non-guest users or the `NamedCredentialGuestCalloutAllowlist` setting for guest users so that you're in control of the Named Credential that users can invoke. The checks apply to all user types, including guest and authenticated users.

These checks can change how existing Omniscripts behave. A callout that doesn't match a rule doesn't run, so add the rules before you turn on the flag. Turn on the flag in a sandbox first, test the Omniscripts that use a Named Credential as a non-guest user and as a guest user, and then turn on the flag in production. For more information, see [Approved Named Credential Callouts for Omniscript HTTP Actions](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

Besides the checks that these flags control, Salesforce turned on some required security checks by default. These checks validate the input that the Omnistudio designers accept, limit the records and components that builders can access, and protect user sessions and browser messages at runtime. You don't need to do anything.

To learn more about how to turn on security checks, see [Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5 "To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.").

#### See Also

- [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.")
- [Omnistudio Component Assessment Security Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")