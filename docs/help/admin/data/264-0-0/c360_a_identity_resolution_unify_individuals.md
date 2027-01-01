---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd156a6b1558cc61d3d79ad814c4b3e3b1564ce6ba1a732558ac2455509073d0
title: Unify Individuals or Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_unify_individuals.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_individuals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 356d4cb49aad9ea862a662a838e90d059d749506f1f6cca00b71c0ec8fd9ddbb
description: Identity resolution in Data 360 offers several different ways to unify your records. The unification type you select determines what types of objects you can base your unified profiles on, the output objects created by the ruleset, and the speed at which records can be unified.
products:
  - Data 360
release: "264"
---
# Unify Individuals or Accounts

Identity resolution in Data 360 offers several different ways to unify your records. The unification type you select determines what types of objects you can base your unified profiles on, the output objects created by the ruleset, and the speed at which records can be unified.

- **[Individual Object Data Modeling Requirements](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_individual.htm&release=264.0.0&type=5)**  
    Map the following fields during data modeling to prepare data about individuals for the identity resolution process.
- **[Account Object Data Modeling Requirements](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_account.htm&release=264.0.0&type=5)**  
    Map the following fields during data modeling to prepare data about your accounts for the identity resolution process.
- **[Unify Individuals or Accounts Based on Party Identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_partyidentifier.htm&release=264.0.0&type=5)**  
    Party identifier refers to the exact match of the Identification Number, Identification Name, and Party Identification Type fields in the Party Identification object. This type of match is useful for matching unique identifiers, such as government ID, first-party cookies, external MDM systems, and vendor-specific IDs.
- **[Unify Individuals or Accounts with an External Link](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_externallink.htm&release=264.0.0&type=5)**  
    Matching on an external link lets you unify profiles that have been identified as matching in an external data source. Your source data must include an ID that identifies the matched records.
- **[Unify Individual Profiles in Real Time](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_realtime.htm&release=264.0.0&type=5)**  
    Real-time profile unification reviews profile information immediately and completes real-time profile matching in milliseconds. Real-time matching matches information about an active end user to a unified profile so that you can personalize your app or website within milliseconds.
- **[Unify Profiles with Your MDM Records](https://help.salesforce.com/s/articleView?id=data.d360_a_identity_resolution_unify_profiles_mdm_records.htm&release=264.0.0&type=5)**  
    Use your master data management (MDM) golden records as the base for unified profiles in Data 360. Import profiles that your MDM matched, or link MDM records to engagement data that your MDM doesn't manage.

#### See Also

- [_Salesforce Help_: Individual Object Data Modeling Requirements](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_individual.htm&release=264.0.0&type=5 "Map the following fields during data modeling to prepare data about individuals for the identity resolution process.")
- [_Salesforce Help_: Account Object Data Modeling Requirements](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_account.htm&release=264.0.0&type=5 "Map the following fields during data modeling to prepare data about your accounts for the identity resolution process.")