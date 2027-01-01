---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e102a6067c391954681bf805d50a3f22400bf04cfa3c57e2f67ab46e02bd3e0
title: Define Rules Engine with Transaction Processing Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_specify_which_rule_engine_to_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f1c4ca3098be41b303c467470df6132ea3515509bb516f3c0a42e157b60a349
description: Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page.
products:
  - Revenue Cloud
release: "264"
---
# Define Rules Engine with Transaction Processing Types

Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Constraint Rules Engine services aren’t available in Government Cloud. For more information, contact your Salesforce account executive.

[Configure the transaction processing type](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&language=en_US) with the appropriate RuleEngine value:

- To use Business Rules Engine, specify StandardConfigurator as the RuleEngine value.
- To use Constraint Rules Engine, specify AdvancedConfigurator as the RuleEngine value.

Sales reps can’t see the fields in Transaction Processing Type records. If necessary, append the name of the rules engine to the Transaction Processing Type record name.

Set the default transaction processing type only if you plan to use Business Rules Engine. When you enable Constraint Rules Engine, AdvancedConfigurator automatically becomes the default rules engine.

When users create quotes and orders, the Transaction Type field is automatically populated with the default Transaction Processing Type record. The Transaction Type field on a quote or order determines the rule engines that's used to validate product configurations, and to execute configuration rules and constraints.

  
| Enabled Feature | Rules Engine Used | Conditions |
| --- | --- | --- |
| Only Constraint Rules Engine is enabled | Constraint Rules Engine | Configuration rules are run by using Constraint Rules Engine. |
| Only Business Rules Engine is enabled | Business Rules Engine | StandardConfigurator is specified as the rule engine in the associated Transaction Processing Type record. |
| Only Business Rules Engine is enabled | No rules engine used | There's no Transaction Type value on quotes and orders, or no Rule Engine value on the Transaction Processing Type record. |
| Both rules engines are enabled | Business Rules Engine | StandardConfigurator is specified as the rule engine in the associated Transaction Processing Type record. |
| Both rules engines are enabled | Constraint Rules Engine | StandardConfigurator is not specified as the rule engine in the associated Transaction Processing Type record. |