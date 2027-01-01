---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4819a92f1e4bf4c3ca3761e8400181b1b70ae1346f75cc23b35e0a2d6d246d18
title: Article Quality Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_quality_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b52870b09f0c863fe94a75daab17e24b5f7ded70ea23d019f3fd4d42d6d700e
description: Review these considerations before you set up and use Article Quality.
products:
  - Service Cloud
release: "264"
---
# Article Quality Considerations

Review these considerations before you set up and use Article Quality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **Analysis results reflect the field-level security of whoever ran the analysis.** Article quality analysis results are saved on the article record and visible to all users who can view the article. The results reflect the field-level security of whoever ran the analysis, not the viewer's. Users viewing saved results may see findings for fields they don't have access to, or miss findings for fields the original user couldn't access. In orgs where users have different levels of field access, the same article may show incomplete or inconsistent results depending on who ran the analysis.