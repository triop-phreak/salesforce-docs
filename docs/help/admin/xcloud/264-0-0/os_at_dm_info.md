---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0360c7f290dd907c5e929df20f3fb1baef29985e886a5b190cca35e4b413536
title: "Subagent: Data Mapper Information (Pilot)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_at_dm_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_at_dm_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c65fdc7e57e3eb2432fbfb85a09f4e7b6b08cec96d6d8e4c0715ae4952d43429
description: Data Mapper designers can use the Data Mapper Information subagent for getting information about Data Mappers and the integration among Data Mappers, Integration Procedures, Omniscripts, and Flexcards.
products:
  - Omnistudio
release: "264"
---
# Subagent: Data Mapper Information (Pilot)

Data Mapper designers can use the Data Mapper Information subagent for getting information about Data Mappers and the integration among Data Mappers, Integration Procedures, Omniscripts, and Flexcards.

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">DataMapperInformation</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_ref_answer_questions_with_documentation.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Answer Questions with Salesforce Documentation (Beta)</u></a></td></tr></tbody></table>

## Example

A Data Mapper designer wants to understand when to use a Data Mapper Load vs. Data Mapper Transform. They launch Agentforce and enter this utterance: I have an Omniscript in which the user enters some data. I want to design a Data Mapper that formats this data into a specific JSON format. Should I use a Data Mapper Load or Transform?

The agent generates the answer with the specified details. It also links to relevant articles in Salesforce Help.