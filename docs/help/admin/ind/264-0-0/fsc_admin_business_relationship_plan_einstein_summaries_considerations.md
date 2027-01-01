---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25d2b94e483566762de6b8e79696faaa030e25e2831be06d9bdd3cf7a1c834b3
title: Prerequisites for Setting Up Einstein Summaries for Business Relationship Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_einstein_summaries_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802ceb02d383cb6e6eb3919cd0b8419b41ef34601ea356c8d640a43718b4d8f4
description: Before you set up the business relationship plan-related summary feature by using Einstein Generative AI, review these considerations.
products:
  - Financial Services
release: "264"
---
# Prerequisites for Setting Up Einstein Summaries for Business Relationship Plan

Before you set up the business relationship plan-related summary feature by using Einstein Generative AI, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

- [Turn on Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup.htm&language=en_US) in the Sales Cloud.
- [Enable Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_enable.htm&language=en_US) in Financial Services Cloud.
- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) in Salesforce.
- [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US) in Salesforce. You can clone and customize the prebuilt summary prompt templates in Prompt Builder.
- [Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&language=en_US) to work with the Summarize an Interaction prompt template.
- Additionally, configure Omnistudio to work with the Summarize an Interaction prompt template. See [Omnistudio Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&language=en_US)
- [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US) setting in the Omnistudio.