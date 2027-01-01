---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa88f0d311fc9c6398838729372e3e436d154a09f2494805b437879c5beed689
title: Custom Metadata Configurations for Trade Promotion Management Winter ’25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_custom_metadata_configuration_updates_252.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_custom_metadata_configuration_updates_252.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9b1c6abddb15dbff5d08fefeb6dd6db38e63df760209c8cd1b44330371bea02
description: When you install or upgrade to Trade Promotion Management Winter ’25, perform a few additional steps in your custom metadata configurations to prevent problems with linking tactics to a claim.
products:
  - Consumer Goods
release: "264"
---
# Custom Metadata Configurations for Trade Promotion Management Winter ’25

When you install or upgrade to Trade Promotion Management Winter ’25, perform a few additional steps in your custom metadata configurations to prevent problems with linking tactics to a claim.

- **[Filter Active Promotions In Your Claims](https://help.salesforce.com/s/articleView?id=ind.filter_active_promotions_tactics.htm&release=264.0.0&type=5)**  
    To make sure that tactics from inactive promotions don't appear when you link tactics to your claim, customize your metadata configuration.
- **[Filter Relevant Tactics](https://help.salesforce.com/s/articleView?id=ind.filter_relevant_tactics.htm&release=264.0.0&type=5)**  
    Update the Customer Anchor query definition's default value so the Link Tactics page in Claims shows only tactics relevant to the promotion, instead of tactics from every customer in the sales org.