---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8c5df471fd44c196e3ff3e67025f0a808ce345e057c22f51bd06d93a1a74952
title: Considerations for Using Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fc89c6f9aa647b9e68d5642431faadd72bc9e189016c34f678a2794dcf261e6
description: While setting up Financial Summary Rollup, keep in mind these considerations for cloning, customizing, and running predefined Data Processing Engine definitions.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Financial Summary Rollup

While setting up Financial Summary Rollup, keep in mind these considerations for cloning, customizing, and running predefined Data Processing Engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Review these considerations:

- The total count of Data Processing Engine definition limits in Salesforce includes definitions and their associated resources such as data source objects, nodes, fields, and filter conditions. Always check the [org limits for Data Processing Engine definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&language=en_US).
- To periodically generate summary rollup results, create a schedule-triggered flow and link the corresponding Data Processing Engine definition that aggregates financial information. If you plan to run multiple Data Processing Engine definitions to aggregate different types of financial information for a household or an individual account, create the corresponding number of scheduled flows.
- When you clone and customize a predefined Data Processing Engine definition, retain the process type as Financial Summary Rollup.
- Prebuilt field validations aren't included with the Data Processing Engine definition templates. For instance, though the Household Asset and Liability Summary Data Processing Engine definition calculates asset and liability values for household members based on individual member share percentages, it does not validate if the total exceeds 100%. Salesforce recommends that you add field validations as needed for your business.
- The last updated timestamp shows the date and time following the completion of the Data Processing Engine definition sync, and recipe run operations.
- If the account record type is business account and has an associated PartyRelationshipGroupID, the PartyRelationshipGroup lookup field in the AccountFinancialSummary object is autopopulated.