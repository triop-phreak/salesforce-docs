---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba68ba10e8aa26c3cdde99631d10769270d833552459b86a81101699ba8d91c
title: Advanced Security Checks for Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_advanced_security_checks_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_advanced_security_checks_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c6b98cf4d905f9e6cefb1bbea1c46099858a047cec7c9f1508d72ed2a92a80a
description: Advanced security checks for Omnistudio for Managed Packages make sure that users access only the objects, fields, records, and Apex classes that they have permission to use, and that Omnistudio components connect only to the destinations that you approve.
products:
  - Omnistudio
release: "264"
---
# Advanced Security Checks for Omnistudio for Managed Packages

Advanced security checks for Omnistudio for Managed Packages make sure that users access only the objects, fields, records, and Apex classes that they have permission to use, and that Omnistudio components connect only to the destinations that you approve.

Some checks are on by default. You turn on the others. Checks that can change how existing components behave are off by default so that you can test them before you turn them on.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important In the Spring '27 release, Salesforce turns on the `RuntimeStrictSecurity` and `RuntimeEnhancedSecurity` settings by default to enhance org security. Review and prepare your configuration for a seamless transition and to prevent potential service interruptions.

These are the tentative dates for Spring '27.

 
| Release Group | Date |
| --- | --- |
| Sandboxes (Preview) | January 8, 2027 |
| R0 | January 15, 2027 |
| R1 | February 5, 2027 |
| R2a | February 19, 2027 |

- **[Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels_managed_package.htm&release=264.0.0&type=5)**  
    Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.
- **[Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5)**  
    The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.
- **[Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5)**  
    Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.

#### See Also

- [Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels_managed_package.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5 "Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.")
- [Component Assessment Security Tool for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")
- [Previously Enforced Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_advanced_security_updates_overview.htm&release=264.0.0&type=5 "Advanced security checks for Omnistudio for Managed Packages enhance data protection by enforcing stricter validation of access and permissions. When enabled, these checks validate object-level access, field-level security, and Apex class permissions for all users, including guest, authenticated, and non-authenticated users, across Omnistudio components.")