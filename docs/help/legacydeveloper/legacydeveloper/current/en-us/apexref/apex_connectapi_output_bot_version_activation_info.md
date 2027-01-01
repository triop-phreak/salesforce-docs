---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a9d15a3fee3a8d49895818eaa256ae3d61d439ee49fce5f8b8a6c563a808ff96
title: ConnectApi.BotVersionActivationInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_bot_version_activation_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bot_version_activation_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cd1e0060adffb9a9fb4f489b56586498c530f78eed39371742fbb08a2bb7c76
description: Success or failure information of the bot version activation.
---
# ConnectApi.BotVersionActivationInfo

Success or failure information of the bot version activation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| isActivated | Boolean | Indicates whether the bot is active or not. | 51.0 |
| messages | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | Failure messages. | 50.0 |
| success | Boolean | Indicates whether the activation was successful or not. | 50.0 |