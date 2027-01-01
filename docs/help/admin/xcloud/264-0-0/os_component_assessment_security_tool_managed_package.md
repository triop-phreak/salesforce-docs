---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddde6ea7e99641f5d2c0ac8a2dc81f761e2e189283a37d7b514a322aaae94d2b
title: Component Assessment Security Tool for Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_component_assessment_security_tool_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9b94f4c10d7be7233f0b5769bab8e043e5fb7c1149cbb7e5b717c3180a24e94
description: Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.
products:
  - Omnistudio
release: "264"
---
# Component Assessment Security Tool for Omnistudio for Managed Packages

Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Salesforce introduced the Omnistudio Component Assessment tool to help you manage the new security enhancements in your Omnistudio implementation. In the Spring '27 release, Salesforce enforces the security enhancements.

The report doesn't provide assessment results for all your implementations, such as custom code or enhancements that depend dynamically on runtime values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note We recommend reviewing and testing your implementations in a sandbox with the strict security checks enabled before turning on the strict security checks in production.

Salesforce is tightening how Omnistudio on the managed package runtime checks user access, validates input, and connects to other systems. Some of these checks can change how your existing Omniscripts, Integration Procedures, Flexcards, and Data Mappers behave. The Omnistudio Component Assessment tool scans the component definitions in your org and generates an Omnistudio Component Assessment report with the list of components that the new security checks potentially affect, with guidance to fix each one.

The Omnistudio Component Assessment tool finds components that the strict security checks affect and generates a report with the findings. The report covers Omniscripts, Integration Procedures, Flexcards, and Vlocity Cards that call external systems through Named Credentials or query data. For each component, it lists the Named Credentials to add to the allowlist or the objects that users need access to. Review these changes before you turn on the checks.

The Omnistudio Component Assessment tool doesn't change your components, settings, or permissions. Turn on the security checks in a sandbox, run the tool, fix what it reports, and then turn on the security checks in production.

## When to Use the Omnistudio Component Assessment Report

Use the Omnistudio Component Assessment tool to generate an Omnistudio Component Assessment report if your org uses the managed package runtime. The report scans Omniscripts, Integration Procedures, Flexcards, and Data Mappers on standard or custom objects.

The tool emails the report as an Excel (.xlsx) file to the user who runs it.

## Limitations

- The Omnistudio Component Assessment tool scans only Omnistudio components. It doesn't scan custom Apex classes, Lightning web components, Visualforce pages, or other code that calls Omnistudio. Review that code yourself. For more information about the respective security fixes, see [Secure Components with Strict Security Checks in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.").
- The report can't tell which users run a component. For example, it lists the objects that a Flexcard queries, but it can't tell whether guest users or Experience Cloud users view that Flexcard. Check that these users have the required access.
- Values that are set at runtime, such as merge field values, redirect targets, and response sizes, aren't known when the report runs. Checks that depend on those values aren't reported.

## Related Topics

- [Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.")
- [Component Assessment Report Results for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results_managed_package.htm&release=264.0.0&type=5 "Learn what each column of the Omnistudio Component Assessment report means.")
- [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.")

- **[Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5)**  
    Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.
- **[Component Assessment Report Results for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results_managed_package.htm&release=264.0.0&type=5)**  
    Learn what each column of the Omnistudio Component Assessment report means.