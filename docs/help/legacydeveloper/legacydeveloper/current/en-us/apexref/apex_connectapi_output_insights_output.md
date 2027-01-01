---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 658fe9e020bf464747c57218d3edb11a9df4289278bbbe38c7de63c11cfa188d
title: ConnectApi.InsightsOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_insights_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_insights_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eeb2ebdb3ddf29eb5fbf2bc8b5b1e4464d328fbd4ce284a23ed3c50593e0289
description: Insight details for a business objective, or goal.
---
# ConnectApi.InsightsOutputRepresentation

Insight details for a business objective, or goal.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| dashboardUrl | String | URL to the dashboard where the insight can be viewed. | 62.0 |
| insightSummaryText | String | A localized, human-readable summary of the insight value's performance, including the change from the previous value. | 62.0 |
| name | String | Name of the insight. | 62.0 |
| values | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​InsightsValues​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_insight_values_output.htm "Insight value details for a business objective, or goal.")\> | List of insight categories. | 62.0 |