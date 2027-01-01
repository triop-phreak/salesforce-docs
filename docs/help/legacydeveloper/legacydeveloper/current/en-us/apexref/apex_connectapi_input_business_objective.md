---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4d51562d68990b5e38f34f5f0214f3a3a336ecf7f81b82acfe63fba377045317
title: ConnectApi.BusinessObjectivesInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_business_objective.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_business_objective.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9b43ed6d7b55d972028ec412978dd2f08cd87d02bdee55a87607fa6423f680
description: A business objective, or goal, and insights associated with it.
---
# ConnectApi.BusinessObjectivesInputRepresentation

A business objective, or goal, and insights associated with it.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| businessObjectiveId | String | ID of the business objective. | Required | 62.0 |
| insightSummary | [ConnectApi.BusObjInsights​InputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bus_obj_insights.htm "Insights associated with a business objective, or goal.") | A summary of insights about the business objective. | Optional | 62.0 |