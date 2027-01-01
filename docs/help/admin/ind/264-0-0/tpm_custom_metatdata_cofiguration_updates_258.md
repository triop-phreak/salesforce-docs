---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc45fbf665e51da46c4e0195af44acf2a270d7d8045b44a895c6df0f4b05f557
title: Custom Metadata Configurations for Trade Promotion Management Winter ’26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_custom_metatdata_cofiguration_updates_258.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_custom_metatdata_cofiguration_updates_258.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1610d6d2cb26394d1ac14107bed8a951520afe7f954f30098e0133deb7ac5b1
description: When you install or upgrade to Trade Promotion Management Winter ’26, perform a few additional steps in your custom metadata configurations to prevent problems with linking tactics to a claim.
products:
  - Consumer Goods
release: "264"
---
# Custom Metadata Configurations for Trade Promotion Management Winter ’26

When you install or upgrade to Trade Promotion Management Winter ’26, perform a few additional steps in your custom metadata configurations to prevent problems with linking tactics to a claim.

- **[Adjust Custom Parameters for the Filtered Tactic Selection Query](https://help.salesforce.com/s/articleView?id=ind.tpm_adjust_custom_params.htm&release=264.0.0&type=5)**  
    Starting in Winter '26, the Filtered Tactic Selection Query includes new custom metadata records that can conflict with existing custom configurations. To prevent conflicts, manually adjust the parameter order if you customized the Link Tactics feature with additional query parameters or conditions.