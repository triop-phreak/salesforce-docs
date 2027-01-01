---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d55a63be3ec7f15493941a99bfdb1262066e7b59ba322b8eb7ab2d6895dc73e3
title: ConnectApi.ArticleSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_article_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_article_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12c8255eaf9178e4484abce34f1df859ff84e0210939458848237c0d39c9c6da
description: A knowledge article summary.
---
# ConnectApi.ArticleSummary

A knowledge article summary.

Subclass of [ConnectApi.ActorWithId](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actorWithIdOutput.htm "Actor with ID.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| articleType | String | Type of the knowledge article. | 37.0 |
| knowledgeArticle​VersionId | String | ID of the knowledge article version. | 39.0 |
| lastPublishedDate | Datetime | Last published date of the knowledge article. | 37.0 |
| rating | Double | The rating of the article. | 37.0 |
| summary | String | Summary of the knowledge article contents. | 37.0 |
| title | String | Title of the knowledge article. | 37.0 |
| urlName | String | URL name of the knowledge article. | 37.0 |
| viewCount | Integer | Number of times the knowledge article has been viewed. | 38.0 |