---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 041c68e18d7d2c8862b79a26e7b911eaa8bfa184f48626c1b0eabf63b667ac00
title: Review Domain Types Configured in the Domains.xml Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_domain_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_domain_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f141214e39174d0e19b95a8b85a4e38f22eba0e74b2916c037533240afabdb34
description: Review the XML domain structures available for contract-driven mobile picklists.
products:
  - Consumer Goods
release: "264"
---
# Review Domain Types Configured in the Domains.xml Contract

Review the XML domain structures available for contract-driven mobile picklists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Use these XML structures within Domains.xml to configure various picklist behaviors:

- **[Field-Sourced Picklists](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_field_sourced_picklists.htm&release=264.0.0&type=5)**  
    Directly source values from an object field.
- **[Filtered (Whitelisted) Picklists](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_filtered_picklists.htm&release=264.0.0&type=5)**  
    Restrict allowed picklist values using a whitelist.
- **[Virtual Picklists](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_virtual_picklists.htm&release=264.0.0&type=5)**  
    Define dynamic or standalone picklist values directly in the contract.
- **[Per-Value Customizations](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_picklist_customizations.htm&release=264.0.0&type=5)**  
    Apply UI icons, translations, and validation logic to specific picklist values.