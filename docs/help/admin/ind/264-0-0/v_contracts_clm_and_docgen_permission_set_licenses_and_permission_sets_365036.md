---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec52f13e9a95972ad58e37f493d4ad621398ded1fcccd6f313586479f58de1b8
title: CLM and DocGen Permission Set Licenses and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_permission_set_licenses_and_permission_sets_365036.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_permission_sets_365036.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c26bed11b2a471013f798cab9a8dfed55cf66fb81b8325e78f622a7e2a4e4da
description: Permission set licenses incrementally provide user-level functionality for individual users. Permission sets are a collection of settings and permissions that give users access to various tools and functions.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Permission Set Licenses and Permission Sets

Permission set licenses incrementally provide user-level functionality for individual users. Permission sets are a collection of settings and permissions that give users access to various tools and functions.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)

Tip Non-admin users who have a custom profile (not the Salesforce Standard profile) need additional permissions to generate documents, even when they’re assigned the out-of-the-box DocGen User permission set. The requirement applies to CME 900.667 and INS 890.500 package versions and later. See this [knowledge article](https://help.salesforce.com/s/articleView?id=005467271&type=1&language=en_US).

Create a custom permission set that includes these permissions, and then assign it to your non-admin users:

- Read and Create access to the Document object (Document\_\_c).
- Read and Edit access to these Document\_\_c fields:
    - ObjectId\_\_c
    - DocumentSourceId\_\_c
    - DocumentTemplateId\_\_c
- If your users generate documents with the Single Web LWC, also include:
    - Read access to the Document Section object (DocumentSection\_\_c)
    - Read access to these DocumentSection\_\_c fields:
        - SectionContent\_\_c
        - DisplayHeaderData\_\_c
        - TemplateSectionData\_\_c
        - Type\_\_c
        - IsInNewPage\_\_c
        - ItemSectionFontStyle\_\_c
    - Salesforce requires Read access to the Document\_\_c object in the same permission set when you grant Read access to the DocumentSection\_\_c object.

- **[CLM and DocGen Permission Set Licenses and for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_for_hins_365039.htm&release=264.0.0&type=5)**  
    Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. CLM and DocGen make a number of permission set licenses available for HINS.
- **[CLM and DocGen Sample Permission Set Reference for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.htm&release=264.0.0&type=5)**  
    Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.
- **[CLM and DocGen Permission Set Licenses for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_for_cme.htm&release=264.0.0&type=5)**  
    Permission set licenses incrementally provide user-level functionality for individual users. By assigning PSLs to users, administrators can extend a user’s entitlements. CLM and DocGen make a number of permission set licenses available for CME.
- **[CLM and DocGen Sample Permission Sets Reference for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_reference_for_cme.htm&release=264.0.0&type=5)**  
    Use CLM and DocGen sample permission sets to extend the features and functionalities of your user licenses.