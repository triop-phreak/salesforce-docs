---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1cf112a0b9ad83d51d333d44624676552d4628ac4cc82adf1e492ea1206b566
title: Defer Sharing Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-techniques-deferred-sharing-calculation.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deferred-sharing-calculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4f8c7e2344c53884ea68eea7e8e8452d064423cfe8d86dfee525f1ffb1048b7
products:
  - Salesforce Platform
---

# Defer Sharing Calculation

In some circumstances, it might be appropriate to use a feature called *defer sharing calculation*, which allows users to defer the processing of sharing rules until after new users, rules, and other content have been loaded.

An organization’s administrator can use a defer sharing calculation permission to suspend and resume sharing calculations, and to manage two processes: group membership calculation and sharing rule calculation. The administrator can suspend these calculations when performing a large number of configuration changes, which might lead to very long sharing rule evaluations or timeouts, and resume calculations during an organization’s maintenance period. This deferral can help users process a large number of sharing-related configuration changes quickly during working hours, and then let the recalculation process run overnight between business days or over a weekend.

