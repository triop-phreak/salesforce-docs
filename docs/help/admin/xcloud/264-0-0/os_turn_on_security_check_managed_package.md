---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb36558270ab6515cee103656bf030a21dc3a2f9ce94a8712d4f2365de22457d
title: Turn On a Security Check for Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_turn_on_security_check_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 496ab1f621b9417e56f825dbde820372041b34214e883690e5219a6b2e8ce517
description: Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.
products:
  - Omnistudio
release: "264"
---
# Turn On a Security Check for Omnistudio for Managed Packages

Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.

For information about data models, see [Does Your Org Use Custom or Standard Objects? (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&release=264.0.0&type=5 "For the managed package runtime, to determine whether your org uses Omnistudio standard objects or Omnistudio for Managed Packages custom objects, go to Setup and find Omni Interaction Configuration."). If you're not sure, check which page exists in your org: orgs on the custom data model have General Settings, and orgs on the standard data model have Omni Interaction Configuration.

#### See Also

- [Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels_managed_package.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.")
- [Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.")

## Turn On a Security Check in Orgs Without an Omnistudio License or Orgs That Use the Custom Data Model

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to General Settings, click **Manage**.
3. Click **New**.
4. In the Name field, enter the flag name.
    
    For example, RuntimeStrictSecurity.
5. In the Value field, enter true.
6. Save your changes.

## Turn On a Security Check in Orgs with an Omnistudio License That Use the Standard Data Model

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, enter the flag name.
    
    For example, RuntimeStrictSecurity. The Name field is auto-populated from the label.
4. In the Value field, enter true.
5. Save your changes.

To turn off a check that you turned on, change the value to false or delete the record.