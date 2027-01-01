---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12d57e857f5e3fc482cc5f8123962d8b64d57bc75c1e114e20f91e9796cd3f7b
title: Usage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_usage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_usage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6451e252d38ee6f3e7d5446e33e0e2e6f225951ad6298b2e01b36c6df0d7d8
description: If you have previously enabled and set up Usage Management, perform the required steps after your Salesforce org upgrades to Winter '27 to ensure business continuity and a smooth transition.
products:
  - Revenue Cloud
release: "264"
---
# Usage Management

If you have previously enabled and set up Usage Management, perform the required steps after your Salesforce org upgrades to Winter '27 to ensure business continuity and a smooth transition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

- **[Update Data Processing Engine Definitions in Overridden Flows](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_update_data_processing_engine_definitions_in_overridden_flows.htm&release=264.0.0&type=5)**  
    Starting Winter '27, we’ve updated the standard Usage Management Data Processing Engine (DPE) definitions to version v4. When your org is upgraded, Salesforce automatically updates the DPE definitions to the latest version (v4) and updates the standard Usage Management flows that use them. However, if you’ve overridden the standard Usage Management flows, those overrides still reference the previous DPE version. You must manually update any overridden flow and replace the DPE definitions with the v4 version before running Usage Summary generation. If you don’t update the overridden flows, consumption won’t be processed.