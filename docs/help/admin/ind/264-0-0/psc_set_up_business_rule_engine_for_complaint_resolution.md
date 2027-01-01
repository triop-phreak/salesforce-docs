---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c541c8dace0ba705e57a7e150b8cd73fd08d14a969453c4c77a216efbc2d339
title: Set Up the Business Rule Engine for Complaint Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_business_rule_engine_for_complaint_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rule_engine_for_complaint_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 398fec971212ca2eda9effb31a386df584c64a63f435b6c794471bcfad1177bc
description: Create the decision matrices and expression set that the Complaint Resolution Agent uses to score complaints and recommend a resolution priority.
products:
  - Public Sector
release: "264"
---
# Set Up the Business Rule Engine for Complaint Resolution

Create the decision matrices and expression set that the Complaint Resolution Agent uses to score complaints and recommend a resolution priority.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete the steps in [Set Up Data Cloud for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_complaint_resolution.htm&release=264.0.0&type=5 "Grant the Data Cloud Salesforce Connector access to complaint and regulatory code records, ingest the records into Data Cloud, and create a search index that the Complaint Resolution Agent can query.").

The Business Rule Engine (BRE) calculates a public complaint score from weighted parameter values. The score helps complaint officers prioritize the cases that need attention first.

1. From the App Launcher, open **Business Rule Engine**.
2. Create a decision matrix named `ParameterValues` and a decision matrix named `ParameterWeights`.
    
    See [Decision Matrices in Business Rules Engine](https://help.salesforce.com/s/articleView?id=industries.bre_decision_matrices.htm&language=en_US).
3. Configure the `ParameterWeights` matrix.
    
    Assign each parameter a positive decimal weight that's less than or equal to 1. The weights of all parameters must add up to 1.
4. Configure the `ParameterValues` matrix.
    
    Map each parameter and sub-parameter to an integer value.
5. In **Expression Set Templates**, create an expression set from the **Calculate Public Complaint Score** template, and then activate it.
    
    See [Expression Sets in Business Rules Engine](https://help.salesforce.com/s/articleView?id=industries.bre_expression_sets.htm&language=en_US).