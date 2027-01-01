---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79ceb82e01f1945f99378fa31ce4926322db0b81c5edff8037a3904d8dfb82ec
title: Identity Resolution Rulesets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_ruleset.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd6a31a5c1c046037ef75ceb2c6300bac2c27f34cdd1e16930056899df253b39
description: Rulesets contain match and reconciliation rules that tell the customer data platform how to link multiple sources of data into a unified profile. Unified profile information is stored in data model objects created by the ruleset.
products:
  - Data 360
release: "264"
---
# Identity Resolution Rulesets

Rulesets contain match and reconciliation rules that tell the customer data platform how to link multiple sources of data into a unified profile. Unified profile information is stored in data model objects created by the ruleset.

- **[Create Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset_create.htm&release=264.0.0&type=5)**  
    Get started with identity resolution by setting up a ruleset to unify accounts, individuals, leads, or households. The primary data model object for your ruleset determines which records are unified. Match and reconciliation rules you add to your ruleset after creating it guide how records are matched.
- **[Identity Resolution Match Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&release=264.0.0&type=5)**  
    Match rules tell Data 360 which profiles to unify during the identity resolution process. Each match rule contains one or more criteria. Profiles are matched when all criteria within a match rule are satisfied.
- **[Identity Resolution Reconciliation Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&release=264.0.0&type=5)**  
    A reconciliation rule specifies how to select a single value to save to a unified field that can’t have multiple values, such as an individual’s name, during the identity resolution process. Reconciliation rules are set at the object level and can be overridden by field-specific reconciliation rules. The reconciliation process doesn’t delete or change any source profile data, update your connected source systems, or tell you which source data to use when working with your customers.
- **[Scheduled and Real-Time Matching in Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_type_compare.htm&release=264.0.0&type=5)**  
    Identity resolution can perform two types of ruleset runs: scheduled or real-time. They differ in how and when the two types of ruleset runs are performed, and how they interact with other features.
- **[Identity Resolution Ruleset Processing Results](https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_summary.htm&release=264.0.0&type=5)**  
    Summary statistics are available after a ruleset job runs for the first time. The Resolution Summary shows the results of the most recent run. The Processing History tab lists each job run for the ruleset, grouped by day and then by hour.

#### See Also

- [_Salesforce Help_: Identity Resolution Terminology](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_terms.htm&release=264.0.0&type=5 "Understand what terms like rulesets and unified objects mean when used in the context of identity resolution.")