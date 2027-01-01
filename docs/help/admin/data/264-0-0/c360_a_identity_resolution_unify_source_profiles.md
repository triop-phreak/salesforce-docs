---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57439b4b91e942f0aa52a7df7093cc3537d5f3ef876ab34d7c1079aff28753a8
title: Unify Source Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_unify_source_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_source_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4df63b0300ecb5d12d6930058a3eb6d48933103dd1b810829c9caa23a24ee50d
description: Use identity resolution in Data 360 to consolidate data from different sources into comprehensive views of your customers and accounts. Identity resolution uses matching and reconciliation rules to link data about people or accounts into unified profiles. Identity resolution creates complete, actionable views of your customers but doesn’t create golden records and isn’t a master data management (MDM) system. Each unified profile contains all the unique contact point values from all sources. You choose which view of your customers to use based on each business use case you want to solve.
products:
  - Data 360
release: "264"
---
# Unify Source Profiles

Use identity resolution in Data 360 to consolidate data from different sources into comprehensive views of your customers and accounts. Identity resolution uses matching and reconciliation rules to link data about people or accounts into unified profiles. Identity resolution creates complete, actionable views of your customers but doesn’t create golden records and isn’t a master data management (MDM) system. Each unified profile contains all the unique contact point values from all sources. You choose which view of your customers to use based on each business use case you want to solve.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Unified profile data empowers your reps to sell, service, and market more effectively with 360-degree views of each customer.

- Prioritize high-value leads from existing or key accounts.
- Boost sales effectiveness with personalized, relevant marketing across channels.
- Enable seamless information sharing across departments.
- Equip reps with full account history for contextual conversations and cross-channel consistency.
- Empower sales and service to identify cross-sell and upsell opportunities.

Set up identity resolution rulesets after transforming and mapping source data to data model objects (DMOs). Mapping must be completed before creating rulesets.

- **[About Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&release=264.0.0&type=5)**  
    Identity resolution is the processing engine that generates unified profiles from source profile data stored in Data 360. Unified profiles act as a system of reference to unlock our source data. Understand how and when source profiles are processed and what you can do with unified profile output.
- **[Profile Unification Types](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unification_types.htm&release=264.0.0&type=5)**  
    Identity resolution in Data 360 offers several different ways to unify your records. The unification type you select determines what types of objects you can base your unified profiles on, the output objects created by the ruleset, and the speed at which records can be unified.
- **[Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset.htm&release=264.0.0&type=5)**  
    Rulesets contain match and reconciliation rules that tell the customer data platform how to link multiple sources of data into a unified profile. Unified profile information is stored in data model objects created by the ruleset.
- **[Optimize Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_optimize.htm&release=264.0.0&type=5)**  
    Consider these best practices and troubleshooting tips for the data you bring in and send out of Data 360 to get the most of your unified profiles.

#### See Also

- [_Trailhead_: Data and Identity in Data 360](https://trailhead.salesforce.com/en/content/learn/modules/data-and-identity-in-salesforce-cdp)