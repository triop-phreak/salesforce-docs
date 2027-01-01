---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3756c2946c550cb29e08df7dbdfab555af9dc3cbbd9c452a39bbafed0c6b194c
title: CLM and DocGen Sample Permission Set Reference for HINS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f97259602413219e5cb7da9a3ddf64094d1cef5ae564c3bccd7406a9d299e6
description: Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Sample Permission Set Reference for HINS

Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.

Starting Spring '22, you can deploy the HINS sample CLM and DocGen permission sets by running scripts in the developer console. To learn more about deploying the sample permission sets, see [Create CLM and DocGen Sample Permission Sets](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__create_clm_and_docgen_sample_permission_sets_for_hins_spring__22.htm&release=264.0.0&type=5 "You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The sample permission sets are a recommended set of minimum permissions. These permission sets can be customized.

- **[CLM and DocGen Sample Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_hins_365165.htm&release=264.0.0&type=5)**  
    Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.
- **[CLM and DocGen Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_organization_wide_sharing_defaults.htm&release=264.0.0&type=5)**  
    You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.
- **[CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5)**  
    Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.
- **[CLM and DocGen Personas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_personas.htm&release=264.0.0&type=5)**  
    Depending on the CLM and DocGen persona, the user has the ability to generate and design documents.