---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a86bad7f2f14e069c33e7cf2e1b7684d7c5fcbda4e92f3e59816a8b2ff4ae070
title: Omnistudio Component Assessment Security Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_component_assessment_security_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd4a78b699085b93ced4fb419cdbb64240528bdb7e2f5cc93bb4c4f490d6621e
description: Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Component Assessment Security Tool

Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce introduced the Omnistudio Component Assessment tool to help you manage the new security enhancements in your Omnistudio implementation. In the Spring '27 release, Salesforce enforces the security enhancements.

The report doesn't provide assessment results for all your implementations, such as custom code or enhancements that depend dynamically on runtime values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note We recommend reviewing and testing your implementations in a sandbox with the strict security checks enabled before turning on the strict security checks in production.

Salesforce is tightening how Omnistudio on the standard runtime checks user access, validates input, and connects to other systems. Some of these checks can change how your existing Omniscripts, Integration Procedures, Flexcards, and Data Mappers behave. The Omnistudio Component Assessment tool scans the component definitions in your org and generates an Omnistudio Component Assessment report with the list of components that the new security checks potentially affect, with guidance to fix each one.

The Omnistudio Component Assessment tool finds components that the strict security checks affect and generates a report with the findings. The report covers Flexcard data sources and the Omniscript elements and actions that query data, call external systems, or use cached Integration Procedure responses. For each component, it lists the access that users need and the configuration changes to make, such as Remote Site Settings, Named Credential allowlist entries, or updated SOQL queries.

The report also notes other changes, such as Omniscript file uploads that run outside Salesforce, required permissions on Data Mappers, and invalid Apex REST paths. Review these changes before you turn on the checks.

The Omnistudio Component Assessment tool doesn't change your components, settings, or permissions. Turn on the security checks in a sandbox, run the tool, fix what it reports, and then turn on the security checks in production.

## When to Use the Omnistudio Component Assessment Report

Use the Omnistudio Component Assessment tool to generate an Omnistudio Component Assessment report if your org uses the standard runtime. The tool scans Omniscripts, Integration Procedures, Flexcards, and Data Mappers on standard objects. It doesn't scan managed package objects.

The tool emails the report as an Excel (.xlsx) file to the user who runs it.

## Limitations

- The Omnistudio Component Assessment tool scans only Omnistudio components. It doesn't scan custom Apex classes, Lightning web components, Visualforce pages, or other code that calls Omnistudio. Review that code yourself. For more information about the respective security fixes, see [Secure Omnistudio Components with Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5 "Salesforce enhanced how Omnistudio components check user access, validate input, and connect to other systems.").
- The report can't tell which users run a component. For example, it lists the objects that a Flexcard queries, but it can't tell whether guest users or Experience Cloud users view that Flexcard. Check that these users have the required access.
- Values that are set at runtime, such as merge field values, redirect targets, and response sizes, aren't known when the report runs. Checks that depend on those values aren't reported.

## Related Topics

- [Run the Omnistudio Component Assessment Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.")
- [Omnistudio Component Assessment Report Results](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results.htm&release=264.0.0&type=5 "Learn what each column of the Omnistudio Component Assessment report means.")
- [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.")

- **[Run the Omnistudio Component Assessment Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool.htm&release=264.0.0&type=5)**  
    Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.
- **[Omnistudio Component Assessment Report Results](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results.htm&release=264.0.0&type=5)**  
    Learn what each column of the Omnistudio Component Assessment report means.