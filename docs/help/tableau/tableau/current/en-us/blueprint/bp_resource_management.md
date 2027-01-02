---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4f7f41e192a3ecfc5709a8691377553af4f6d0b17cd2e924c13cb95f555f3e4
title: Resource Management
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96a2d5532f924f978ff18dd06927db44f3bb6593a23821b45d1f004194036e2c
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Skip to main content](#main-content)

# Resource Management

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

While site administrators should be maintaining fresh and relevant content on their sites as outlined in [Measurement of Tableau User Engagement and Adoption](https://help.tableau.com/current/blueprint/en-us/bp_measure_user_engagement.htm), Server Administrators have oversight of the entire server and how the server's resources are utilized as outlined in [Tableau Monitoring](https://help.tableau.com/current/blueprint/en-us/bp_monitoring.htm). The standards you define should be documented and published on the [Tableau Enablement Intranet](https://help.tableau.com/current/blueprint/en-us/bp_enablement_intranet.htm), which is explained in [Tableau Communications](https://help.tableau.com/current/blueprint/en-us/bp_communications.htm). Remember that system performance is a shared responsibility.

## Stale Content Audit

If content is published with a scheduled refresh but not viewed, it is consuming system resources and potentially making it harder for users to locate more relevant content in Tableau Server. The unused content will also add to backup and restore times in Tableau Server. Stale content should be removed two to four times per year. For more information, see [Stale Content](https://help.tableau.com/current/server/en-us/adminview-stale-content.htm).

## Size Audit

Monitor content by establishing policies around workbooks and data source size. Set [data-driven alerts](https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm) on the Stats for Space Usage view to identify which workbooks and data sources exceed the expected size limit, using the version of the default admin views workbook you downloaded and published with extracted data sources. For example, if you set a standard that extract sizes should be less than 1 GB, then alert for anything larger.

## Load Time Audit

Monitor content by establishing policies around workbook load times. Set [data-driven alerts](https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm) on long view load times using the version of the default admin views workbook you downloaded and published with extracted data sources. For workbooks with long-load times, use [Tableau Desktop's](https://help.tableau.com/current/pro/desktop/en-us/perf_record_create_desktop.htm) or [Tableau Server's](https://help.tableau.com/current/server/en-us/perf_record_create_server.htm) Performance Recorder to dive deeper into the events and timing.