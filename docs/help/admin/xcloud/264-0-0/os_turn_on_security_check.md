---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 806a0aae186993fafc05f1c3c3ff6ce65c77aff9ce8858710f062acd3115ea2f
title: Turn On a Security Check for Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_turn_on_security_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d16c80ff4fa984d4d9d97a49ef10d76bd69696ef84e745f3ed534e91af78590
description: To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.
products:
  - Omnistudio
release: "264"
---
# Turn On a Security Check for Omnistudio

To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, enter the flag name.
    
    For example, RuntimeStrictSecurity. The Name field is auto-populated from the label.
4. In the Value field, enter true.
    
    The value isn't case-sensitive.
5. Save your changes.
6. Log out, and then log in again so that the change takes effect.

To turn off the check, change the value to false or delete the record.

#### See Also

- [Omnistudio Security Enforcement Levels for Runtime and Designers](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.")
- [Run the Omnistudio Component Assessment Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.")