---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: dcf645ffa4d6cce6c8797b8aa41fd2c8c7572ee485aa8f9d292c9eed8d28286a
title: ConnectApi.EinsteinPromptTemplateAttachment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_einstein_prompt_template_attachment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_attachment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e5babe4d2a06ef4d0ff0a8f3200be37ba173026fd757642a5309792bb300069
description: Data for file attachments to prompts.
---
# ConnectApi.EinsteinPromptTemplateAttachment

Data for file attachments to prompts.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| exclusionInfo | [ConnectApi.​EinsteinPrompt​Template​Attachment​Exclusion​Info](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_einstein_prompt_template_attachment_exclusion_info.htm "Representation for info of file exclusion from LLM requests") | Information about file attachments that cannot be processed. | 64.0 |
| fileExtension | String | Extension of the file attachment. | 63.0 |
| id | String | Content document ID of the file attachment. | 63.0 |
| latestPublished​Version | String | Content version ID of the file attachment. | 63.0 |
| parentName | String | ParentName of the file attachment. | 64.0 |
| title | String | Title of the file attachment. | 63.0 |