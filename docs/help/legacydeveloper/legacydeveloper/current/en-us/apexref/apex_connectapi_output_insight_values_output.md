---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d1b6cb7d8f92ae25ca6489a9949d237a7b878795db23371d2974687cebb6d411
title: ConnectApi.InsightValuesOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_insight_values_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_insight_values_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a0edc931e07feb76f2848af3ec9b7f8292f5bbeb11e5da87dd46eee78f6580
description: Insight value details for a business objective, or goal.
---
# ConnectApi.InsightValuesOutputRepresentation

Insight value details for a business objective, or goal.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| contextId | String | Salesforce record ID of the record that the insight is based on. | 62.0 |
| name | String | Name of the Salesforce record that the insight is based on. | 62.0 |
| previousValue | Double | Value of the insight for the previous timeframe based on the key performance indicator. | 62.0 |
| value | Double | Value of the insight for the current timeframe based on the key performance indicator. | 62.0 |