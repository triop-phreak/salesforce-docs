---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1108893c5185a89f3da8172dc780e8ebee0ce68713ed2505905f7160efe45b
title: Context Definitions for Insurance Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_cxt_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_cxt_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24532fcca4cf57677f5fe421ba667654f826ae267f7c6dcab32fb385e1153bd9
description: Improve the efficiency of sharing and using business application data with Context Service. This service helps your business users boost application performance by optimizing data access and eliminating redundant inputs. When an application requests data, Context Service gathers all required information from the database and loads it. It then delivers the necessary data to the appropriate processes to meet the application's needs.
products:
  - Insurance
release: "264"
---
# Context Definitions for Insurance Claims

Improve the efficiency of sharing and using business application data with Context Service. This service helps your business users boost application performance by optimizing data access and eliminating redundant inputs. When an application requests data, Context Service gathers all required information from the database and loads it. It then delivers the necessary data to the appropriate processes to meet the application's needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

Insurance Claims Management supports two prebuilt context definitions. A context definition defines the relationship between the nodes and the attributes within each node. Your users can use nodes and attributes to easily access the relevant data from the mapped data source. Both context definitions provide a structured extensible framework that maps relationships between various objects. The context service manages and interacts with Claim data, letting services access, save, and modify mapped source data during transactions. Users can extend these standard contexts to include specific details tailored to their unique business needs, providing flexibility and comprehensive data handling.

- **Claims Context:** Within this context, the SalesTransaction context nodes are mapped to Claim, Claim Attribute, Claim Item, Claim Item Attribute, and Claim Item Related Object. The Standard Configurator searches for SalesTransaction context nodes during the execution of claim workflow rules. This context is used during business processes such as the FNOL process, creating, updating, and retrieving claims, as well as for claim workflow rules.
- **Policy Limit Context:** This context maps relationships for the Insurance Policy Limit, Insurance Policy Limit Tracking, and Claim Coverage Payment Detail objects. This context is used during the execution of default expression sets to calculate claim adjustments and process limits.

- **[Configure Claim Context Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_conf_cxt_mapping.htm&release=264.0.0&type=5)**  
    You can select only one active context definition for the configuration.