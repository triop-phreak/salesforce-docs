---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5320333422e97b4566e24a0d125a278cad276fe6a0efa62b069c39dd803ef7ac
title: ConnectApi.BusObjSummaryOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_bus_obj_summary_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bus_obj_summary_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85de67abfd6a057cd2eede12fb036407450303fa2fd97f8e00c72f158524e80d
description: Summary of a business objective, or goal.
---
# ConnectApi.BusObjSummaryOutputRepresentation

Summary of a business objective, or goal.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| description | String | Description of the business objective. | 59.0 |
| id | String | ID of the business objective. | 59.0 |
| insightSummary | [ConnectApi.​BusObjInsights​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bus_obj_insights_output.htm "Insights related to a business objective, or goal.") | Summary of insights related to the business objective. | 59.0 |
| kpi | String | Key performance indicator associated with the business objective. | 61.0 |
| labelName | String | Display name of the business objective. | 59.0 |
| recommendationSummary | [ConnectApi.​BusObjRecommendations​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bus_obj_recommendations_output.htm "Details of the recommended actions for a business objective, or goal.") | Summary of recommended actions for the business objective. | 59.0 |