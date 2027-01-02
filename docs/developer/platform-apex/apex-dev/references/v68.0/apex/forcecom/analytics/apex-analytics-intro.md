---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce8af944073a1f56a1c77d65273f014e2756463a817821115d2191ff70bba9fd
title: Salesforce Reports and Dashboards API via Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/analytics/apex-analytics-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-analytics-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9966130e15ef38b250366d48ada36fda327ddf709cacd67c84724a960805058e
products:
  - Salesforce Platform
---

# Salesforce Reports and Dashboards API via Apex

The Salesforce Reports and Dashboards API via Apex gives you programmatic access to your report data as defined in the report builder.

The API enables you to integrate report data into any web or mobile application, inside or outside the Salesforce platform. For example, you might use the API to trigger a Chatter post with a snapshot of top-performing reps each quarter.

The Salesforce Reports and Dashboards API via Apex revolutionizes the way that you access and visualize your data. You can:

- Integrate report data into custom objects.
- Integrate report data into rich visualizations to animate the data.
- Build custom dashboards.
- Automate reporting tasks.

At a high level, the API resources enable you to query and filter report data. You can:

- Run tabular, summary, or matrix reports synchronously or asynchronously.
- Filter for specific data on the fly.
- Query report data and metadata.

- **[Requirements and Limitations](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-limitations.md)**


    The Salesforce Reports and Dashboards API via Apex is available for organizations that have API enabled.

- **[Run Reports](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-run-reports.md)**


    You can run a report synchronously or asynchronously through the Salesforce Reports and Dashboards API via Apex.

- **[List Asynchronous Runs of a Report](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-list-async-runs.md)**


    You can retrieve up to 2,000 instances of a report that you ran asynchronously.

- **[Get Report Metadata](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-report-metadata.md)**


    You can retrieve report metadata to get information about a report and its report type.

- **[Get Report Data](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-report-data.md)**


    You can use the `ReportResults` class to get the fact map, which contains data that’s associated with a report.

- **[Filter Reports](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-filter-reports.md)**


    To get specific results on the fly, you can filter reports through the API.

- **[Decode the Fact Map](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-fact-map.md)**


    The fact map contains the summary and record-level data values for a report.

- **[Test Reports](https://developer.salesforce.com/docs/platform/apex-dev/references/analytics/apex-analytics-test-reports.md)**


    Like all Apex code, Salesforce Reports and Dashboards API via Apex code requires test coverage.

**See Also**

- [_Apex Reference Guide_: Reports Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm)
