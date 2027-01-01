---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84b3ae487d0d7b316ca79871d65b9e47266fc3b5a3cd395b4f6c04daa73d3bc9
title: Business Rules Engine in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b5fa4383223e37e28b706866689b57db8a644a86c13d36223c5adfbfaedfd40
description: Automate policy decisions and calculations with Business Rules Engine.
products:
  - Public Sector
release: "264"
---
# Business Rules Engine in Public Sector

Automate policy decisions and calculations with Business Rules Engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Business Rules Engine comprises a suite of services, components, and objects that perform calculations and automate policy decisions. For example, use Business Rules Engine to automatically determine whether applicants qualify for unemployment insurance, small business loans, business licenses, or other public sector programs and services. Create business rules to automate the calculation of qualified benefit amounts, application fees, or other amounts based on input criteria.

The key elements of Business Rules Engine are expression sets and decision matrices.

Expression Sets

Expression sets perform a series of calculations using matrix lookups and user-defined variables and constants. Specifically, expression sets call decision matrices, which are tables that allow you to implement complex rules in a systematic, readable way.

Decision Matrices

Decision matrices match input values to a table row and return the row’s output values. Expression sets and decision matrices accept JSON input from, and return JSON output to, Omniscripts.

Optionally, after you set up your business rule, use Decision Explainer to gain insights into the results of automatic calculations.

#### See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [Decision Explainer with Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_decision_explainer.htm&release=264.0.0&type=5 "Use Decision Explainer to provide transparency into business rule calculations.")