---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 02ab9ee0c3795aebee2652f96f7f2d4edcec25b7ab08a7dc75958820a37ca5ac
title: ConnectApi.NewUserAudienceCriteriaInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_new_user_audience_criteria.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_new_user_audience_criteria.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b0d80b1e11bfb645fb5c84efbddb2601ef8f02ff4b0123b4075d2a3e8ba014e
description: Criteria for the new members type of custom recommendation audience.
---
# ConnectApi.NewUserAudienceCriteriaInput

Criteria for the new members type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteriaInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criteria.htm "Custom recommendation audience criteria type.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| value | Double | The maximum number of days since a user became a site member. For example, if you specify 30, anyone who became a site member in the last 30 days is included in the new members audience. | Required | 36.0 |