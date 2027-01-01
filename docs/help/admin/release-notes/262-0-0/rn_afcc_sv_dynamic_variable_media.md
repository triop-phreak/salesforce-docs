---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0076ae3d0f85cd3aa321f8f6e165234d0d3aad899bf4f8e6a61e9f024070bb9
title: Streamline IVR Flows with Variable-Based Media Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_afcc_sv_dynamic_variable_media.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_sv_dynamic_variable_media.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 570a97e6ca28b858e4429a928bee49bc5b4abac44135d1cdc76aec6cbc67f5dc
description: Build more flexible IVR journeys by allowing the Play Prompt node to fetch media assets based on real-time variable values. Whether you’re switching prompts for a specific marketing campaign or a local dialect, a single node can now handle multiple audio outcomes. This approach eliminates redundant branches, making your IVR flows easier to manage and scale across different customer segments.
products:
  - Cross Cloud
release: "262"
---
# Streamline IVR Flows with Variable-Based Media Selection

Build more flexible IVR journeys by allowing the Play Prompt node to fetch media assets based on real-time variable values. Whether you’re switching prompts for a specific marketing campaign or a local dialect, a single node can now handle multiple audio outcomes. This approach eliminates redundant branches, making your IVR flows easier to manage and scale across different customer segments.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice (Native Telephony)

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US).

**Who:** To configure Interactive Voice Response in your org, you need the Agentforce Contact Center Admin (Salesforce Voice) permission set.

**How:** From your Omni-Channel flow, use the Assignment element to create a variable for your media and then use the variable to set the media value in the Play Prompt action.