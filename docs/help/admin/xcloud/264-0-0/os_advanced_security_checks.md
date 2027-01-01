---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6be2ffd6dc2ab8265cdfa271c025b26a620c865fbbf86c65556fdf996972723e
title: Advanced Security Checks for Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_advanced_security_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_advanced_security_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64eacb00a787c8bae72b9ccd8b8b233bf422468e4d17a97216c17bafe5b6001
description: Salesforce is advancing the Omnistudio platform with upgraded security and refined access controls.
products:
  - Omnistudio
release: "264"
---
# Advanced Security Checks for Omnistudio

Salesforce is advancing the Omnistudio platform with upgraded security and refined access controls.

These enhancements strengthen controls across Omniscripts, Flexcards, Integration Procedures, Data Mappers, and the Omnistudio designers, so you can maintain a secure environment for internal users, authenticated Experience Cloud users, and guest users.

Some checks are on by default. Checks that can change how existing components behave are off by default so that you can test them in a sandbox before you turn them on.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important In the Spring '27 release, Salesforce turns on the `RuntimeStrictSecurity` and `RuntimeEnhancedSecurity` settings by default to enhance org security. Review and prepare your configuration for a seamless transition and to prevent potential service interruptions.

These are the tentative dates for Spring '27.

 
| Release Group | Date |
| --- | --- |
| Sandboxes (Preview) | January 8, 2027 |
| R0 | January 15, 2027 |
| R1 | February 5, 2027 |
| R2a | February 19, 2027 |

- **[Omnistudio Security Enforcement Levels for Runtime and Designers](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels.htm&release=264.0.0&type=5)**  
    Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.
- **[Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5)**  
    The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.
- **[Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5)**  
    To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.

#### See Also

- [Omnistudio Security Enforcement Levels for Runtime and Designers](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5 "To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.")
- [Omnistudio Component Assessment Security Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")
- [Previously Enforced Security Checks for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_security_updates_overview.htm&release=264.0.0&type=5 "The security checks for Omnistudio enforce stricter validation of access and permissions. These checks make sure that users, including guest, authenticated, and non-authenticated users, have the appropriate access to objects and fields used within Omnistudio components.")