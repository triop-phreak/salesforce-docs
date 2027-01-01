---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 926789566f76e9792eefc8817c5100ba6b0e8e46e03636a2d744dc6043fd2445
title: ConnectApi.ContentHubRepositoryCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_content_hub_repository_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_repository_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 724744ac7464726c0b9ed4326b1a289b20ba008f007155dee69e2a56e94f7ee0
description: A collection of repositories.
---
# ConnectApi.ContentHubRepositoryCollection

A collection of repositories.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page of repositories. | 39.0 |
| nextPageUrl | String | URL to the next page of repositories, or null if there isn’t a next page. | 39.0 |
| previousPageUrl | String | URL to the previous page of repositories, or null if there isn’t a previous page. | 39.0 |
| repositories | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ContentHub​Repository](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_repository.htm#apex_connectapi_output_content_hub_repository "A repository.")\> | Collection of repositories. | 39.0 |