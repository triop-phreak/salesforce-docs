---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd8581f243cb1d34892ce10b0b0f925c3379e283556a5a8a5b4ead4c8dd4b05b
title: Things to Know About Company Info Data Integration Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_company_info_rules_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_company_info_rules_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75948e789da4a667909a2235bf6ace441ff4eb005a393d8f608163e7a67063dd
description: Review considerations for using company info data integration rules.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Things to Know About Company Info Data Integration Rules

Review considerations for using company info data integration rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Location Matching for Accounts

Company Info for Accounts matches an account record based on the account’s location. All Dun & Bradstreet countries are supported.

Location Matching for Leads

If a lead contains a value for the Country field, the Company Info for Leads rule adds company information for the domestic headquarters in that country. If the lead doesn’t contain a value for Country, the rule adds global headquarters information.

Separate Field Mapping Settings for Rules

The field mapping selections don’t affect field mapping for company info rules. Each rule has its own customizable field mapping settings.