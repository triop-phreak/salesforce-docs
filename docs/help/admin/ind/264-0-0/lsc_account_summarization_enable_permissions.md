---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76bbdb22e3a95a6ff5772647be1196a64f9dfadddd8b9f8f7e7224e0219c712d
title: Permissions and Admin Settings for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_enable_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_enable_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c647a02e9fdcf20f1aaa1800b767278f96829dea25717449b91b3fbf54793228
description: Make sure your admins and users have the right permissions and licenses to access the Account Summarization solution. Enable the admin settings that grant access to Einstein Generative AI and Cross-Object Field History settings.
products:
  - Life Sciences
release: "264"
---
# Permissions and Admin Settings for Account Summarization

Make sure your admins and users have the right permissions and licenses to access the Account Summarization solution. Enable the admin settings that grant access to Einstein Generative AI and Cross-Object Field History settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Assign these permission sets to Account Summarization admins.
    - Health Cloud Starter
    - Life Sciences Commercial Admin
    - Prompt Template Manager
    - Access Life Sciences Customer Engagement Agentforce
- Assign these permission sets to users.
    - Health Cloud Starter
    - Life Sciences Field Sales Representative
    - Access Life Sciences Customer Engagement Agentforce
- Turn on these admin settings in Life Sciences for Customer Engagement Setup.
    - Account Summarization
    - Territory-Based Derived Sharing
- To create prompts using Einstein Generative AI, turn on Einstein Setup.
- To create object relationship graphs that store historical data of associated records, turn on Cross-Object Field History.