---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9c9175b8bcfa8ffd758ceac7562abf5431d41df6e4256c2939a2552205e40a
title: Additional Set Up For Object Access and Permissions for HINS Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_additional_set_up_for_object_access_and_permissions_for_hins_spring22_359495.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_additional_set_up_for_object_access_and_permissions_for_hins_spring22_359495.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0cce913e9af855df7d4590aa952f6004ca893159da1dfcc3eca272362cb73d9
description: In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Additional Set Up For Object Access and Permissions for HINS Spring '22

In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.

- For content documents, the user must have **Salesforce CRM Content User** selected on their User Detail page in Setup. This checkbox is present if Salesforce CRM Content is enabled in Setup.
- If you're working on an Omnistudio perm enabled org, you must add the respective Omnistudio license and Omnistudio permission set. For more information, see [CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.").
- Refer to [CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.") to see a detailed mapping of the CLM and DocGen persona with the required permission sets and sample permissions sets.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Sample permission sets are recommendations. For more information on how to create and assign CLM and DocGen sample permission sets, refer to the the subsequent optional tasks.