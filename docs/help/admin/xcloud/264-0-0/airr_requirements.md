---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 273eda964dfff3d8e905109130a9f325e937da217aabab74e1e919f5f0be2e5d
title: AI Relationship Research Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4e1c0ca29f806892de31f7dc1fa0c0996fe8b6d630b531a805ea1529cc7b24e
description: Before setting up AI Relationship Research, confirm that your org has the required licenses, permissions, and platform features.
products:
  - Cross Cloud
release: "264"
---
# AI Relationship Research Requirements

Before setting up AI Relationship Research, confirm that your org has the required licenses, permissions, and platform features.

## Required Licenses

 
| Requirement | Why it is needed |
| --- | --- |
| AI Relationship Research license | Enables the product in your org. Contact your Salesforce account executive to add this license. |
| Data 360 | AI Relationship Research uses Data 360 as the foundation for its data architecture. A provisioned Data 360 org is required even if you plan to use CRM data or web search only. |
| Einstein Generative AI | AI Relationship Research uses large language models to conduct research, extract and infer relationships, and generate relationship summaries. Einstein Generative AI must be enabled before you can configure or run AI Relationship Research. |

## Required Permission Sets

  
| Role | Permission Set | Grants access to |
| --- | --- | --- |
| Admin | AI Relationship Research Admin | AI Relationship Research setup and configuration flows |
| End user | AI Relationship Research User | AI Relationship Research component on record pages |