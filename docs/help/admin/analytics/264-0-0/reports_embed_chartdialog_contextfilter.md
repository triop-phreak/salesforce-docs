---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9110bb378a821ce31c54e4b391f1141a600aa4b87a1ad19c304258d88f8844ca
title: Filtering Report Charts to Show Data Relevant to the Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_embed_chartdialog_contextfilter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_embed_chartdialog_contextfilter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 075b0713f3c07a39d7737aebba1a199adf4f4211e1dbca2ebae044522a260e9a
description: Charts usually filter to show relevant data when the chart’s report type has a matching ID field for the record, such as Account ID for an account record. Occasionally, charts show data unfiltered. But you can set up a chart to be filterable if its report type has a lookup to the matching ID field.
products:
  - Cross Cloud
release: "264"
---
# Filtering Report Charts to Show Data Relevant to the Page

Charts usually filter to show relevant data when the chart’s report type has a matching ID field for the record, such as Account ID for an account record. Occasionally, charts show data unfiltered. But you can set up a chart to be filterable if its report type has a lookup to the matching ID field.

## Make a Chart Filterable

When the chart's report type doesn't have a matching ID field for the record, the chart isn’t filtered. Instead, it shows all data.

A report chart on open cases shows information for all accounts on an account record. To make the chart filterable, edit the layout of the chart’s cases custom report type, and add the Account ID field via lookup. Now when you view an account record, the chart is filtered.

## Pick a Relevant Filter

Sometimes when there are multiple ID fields available to filter, the chart doesn’t show any data. In such situations, select the most relevant ID field from the **Filtered by** dropdown in the Chart Properties dialog box. A chart on open opportunities on account records is filtered by Partner Account ID, which isn’t that useful. But we can edit the chart properties and choose Account ID from the dropdown to filter by the account record.

![Selecting a more useful context filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_chartembed_choosediff_filter.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Charts can’t filter for relevant data if the source report has reached the limit of 20 field filters.