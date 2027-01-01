---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13b66302ea9a332d98cff24b72fbb2cb6748e1b6dd548fadaec2f0274534f924
title: Additional Set Up For Object Access and Permissions for HINS Winter '23 and Later Releases and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_additional_set_up_for_object_access_and_permissions_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_additional_set_up_for_object_access_and_permissions_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c784fe375030876615780cf8f8156b5ce2328488c23906b745bf180ce6dc95
description: In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Additional Set Up For Object Access and Permissions for HINS Winter '23 and Later Releases and Later Releases

In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.

- For content documents, the user must have **Salesforce CRM Content User** selected on their User Detail page in Setup. This checkbox is present if Salesforce CRM Content is enabled in Setup.
- [CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.")If you're working on an Omnistudio perm enabled org, you must add the respective Omnistudio license and Omnistudio permission set. For more information, see .
- [CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.")Refer to to see a detailed mapping of the CLM and DocGen persona with the required permission sets and sample permissions sets.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Sample permission sets are recommendations. For more information on how to create and assign CLM and DocGen sample permission sets, refer to the the subsequent optional tasks.