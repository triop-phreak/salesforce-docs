---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e43f9acceeee5ab0da8c992743bd2e2f364673f50622aa70995bd2e39f2fab5
title: Exploratory Org Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_workspace_personal_org_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec82efe1733d1366391bd2ffa84ba01da8f7164b633e6672938360c9882aee8
description: You have complete control over all assets that you create in your Exploratory org. However, access to reused assets is governed by existing access policies and settings.
products:
  - Tableau Next
release: "264"
---
# Exploratory Org Considerations

You have complete control over all assets that you create in your Exploratory org. However, access to reused assets is governed by existing access policies and settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

| Feature | Details |
| --- | --- |
| Data Governance | The Analyst, acting as the Exploratory org owner, is responsible for managing the org's assets through the sharing mechanism. Production data is subject to Attribute-Based Access Control (ABAC) defined in the production org. |
| Credit Consumption | Usage in an Exploratory Org consumes credits at the same rate as usage in your production org. Exploratory Orgs don’t get the reduced consumption rate that applies to sandboxes. For more information, see [Billing Considerations for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&language=en_US). |