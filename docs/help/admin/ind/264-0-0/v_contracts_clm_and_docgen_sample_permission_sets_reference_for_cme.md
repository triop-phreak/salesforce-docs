---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b695d3b733c4863e2c0c862f3f7cf347c1bb9a38871349f3d539c17bb7adefb2
title: CLM and DocGen Sample Permission Sets Reference for CME
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_sample_permission_sets_reference_for_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_reference_for_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b277c94ff3d3fee49254b861a438da08bc0a874c3bce68673d1a736ab10666b6
description: Use CLM and DocGen sample permission sets to extend the features and functionalities of your user licenses.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Sample Permission Sets Reference for CME

Use CLM and DocGen sample permission sets to extend the features and functionalities of your user licenses.

The sample permission sets provide objects, classes, and page access that can be used with the CLM and DocGen permission set licenses and managed permission sets. Some sample permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields. For more information, see [What are Permission Set Licenses, Permission Set Groups, and Permission Sets?](https://help.salesforce.com/s/articleview?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&type=5).

Starting Spring '22, you can download and deploy the sample permission sets and sample permission set groups from the Salesforce Industries Process Library. To learn more about deploying sample permission sets, see [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleview?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The sample permission sets and sample permission set groups are a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. These permission sets can be customized.

- **[CLM and DocGen Sample Permission Set Groups for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_groups_for_cme.htm&release=264.0.0&type=5)**  
    A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. In CLM and DocGen, we recommend these sample permission sets and sample permission set groups for CME.
- **[CLM and DocGen Sample Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_cme.htm&release=264.0.0&type=5)**  
    Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.
- **[CLM and DocGen Permission Set Combinations with Other Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme.htm&release=264.0.0&type=5)**  
    Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.