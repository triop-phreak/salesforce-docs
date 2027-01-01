---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7d0b914296fb343540ae47db9b87cc795f9f212d87b2430d8c4f98c6c202766
title: Transform Plug-In Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1035906029ffe27401e4a2e60b8a63859311ce91c777ac2c71fe17251236a7d3
description: Review required and optional configuration for the context service transform plug-in.
products:
  - Salesforce Document Generation
release: "264"
---
# Transform Plug-In Requirements

Review required and optional configuration for the context service transform plug-in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Mandatory and Optional Configurations

   
| Area | Requirement | Mandatory | Notes |
| --- | --- | --- | --- |
| Token mapping method | Context Service | Yes | The transform plug-in runs only with context service. |
| Apex class | Custom Apex class | Yes | Required to implement transformation logic. |
| Interface | `ind_docgen_api.OpenInterface` | Yes | Required interface for DocGen invocation. |
| Method routing | `invokeMethod → transformTokenData` | Yes | DocGen calls the method by name. |
| Input key | `TokenData` | Yes | Pass as a JSON string. |
| Output key | `TokenData` | Yes | Requires to return a valid JSON as a string. |
| Context Filter | Selected filter | No | Filters run before transformation. |
| Error handling | JSON validation | Recommended | Prevents failures at run time. |
| Guardrails | Follow recommended limits for tokens, data size, and transformations | No | Salesforce enforces limits to ensure efficient use of shared resources in a multitenant environment. See [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm). |