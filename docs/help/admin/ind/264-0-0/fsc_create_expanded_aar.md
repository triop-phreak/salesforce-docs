---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6e4b03d9aea59dc4b98f8f016ea5de5882fac55536ae14144bae49f30b3211
title: Create Expanded Account Relationships in Group Builder (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_expanded_aar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_expanded_aar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b801f1279662b323ff446170174fe6bf154349b5adfb211348926df20f2ad63
description: Create business and personal account relationship hierarchies using the enhanced Account Account Relationship object. Directly associate businesses and legal entities, such as trusts, to households and groups. View a parent company and its subsidiaries, as well as family relationships, in the enhanced Relationship Map.
products:
  - Financial Services
release: "264"
---
# Create Expanded Account Relationships in Group Builder (Managed Package)

Create business and personal account relationship hierarchies using the enhanced Account Account Relationship object. Directly associate businesses and legal entities, such as trusts, to households and groups. View a parent company and its subsidiaries, as well as family relationships, in the enhanced Relationship Map.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- **[Enable Management of the Group’s Relationships with Other Groups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_metadata_aar.htm&release=264.0.0&type=5)**  
    Use the Enable Relationship Group Hierarchy custom metadata types to enable expanded relationship group hierarchies.
- **[Set Up Association Types (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_association_types.htm&release=264.0.0&type=5)**  
    Control how account account relation records are displayed in the Relationship Map and the Actionable Relationship Center components using the Association Type picklist.
- **[Enable Field-Level Security for the Association Type Field (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_fls_aar.htm&release=264.0.0&type=5)**  
    Update field-level security for user profiles to give them access to the Relationship Map enhancements.
- **[Add the Association Type Field to Page Layouts (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_add_assoc_type.htm&release=264.0.0&type=5)**  
    Display a list of values that shows the relationship of accounts in the Relationship Map with the Association Type field. Picklist values are group (parent account), member (child account), and peer (lateral relationship). The default value is group.