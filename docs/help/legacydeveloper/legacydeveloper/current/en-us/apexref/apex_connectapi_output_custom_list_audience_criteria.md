---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f1b6459ba9c287a4b348b0768c01d1beff9e1ec978e75a7aae463d9cbdba4242
title: ConnectApi.CustomListAudienceCriteria
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_custom_list_audience_criteria.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_custom_list_audience_criteria.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60341f1aed60693143d9920062247d21980374ee48220fb7f0df6072a9fb227d
description: Criteria for the custom list type of custom recommendation audience.
---
# ConnectApi.CustomListAudienceCriteria

Criteria for the custom list type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criteria.htm "Custom recommendation audience criteria.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| memberCount | Integer | Total number of members in the custom recommendation audience. | 36.0 |
| members | [ConnectApi.UserReferencePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_reference_collection.htm "A list of user references.") | Members of the custom recommendation audience. | 36.0 |