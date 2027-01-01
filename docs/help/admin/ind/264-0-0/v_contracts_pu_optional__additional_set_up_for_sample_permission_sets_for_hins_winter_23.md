---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8048583983d4281fe463f69b1732bb88a9d627d184b297b3bab55cc3be3d02dd
title: "Optional: Additional Set Up for Sample Permission Sets for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b0a47a7737ef96d7569780b7f4c3391dd2a9e80f940b11ac9913bc28717abf7
description: In the previous tasks you have assigned sample permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Additional Set Up for Sample Permission Sets for HINS Winter '23 and Later Releases

In the previous tasks you have assigned sample permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.

- Provide read and edit access to the Document object, for users who are assigned DocGenInd All Designer and DocGenInd Runtime All sample permission sets. From Setup, open Profiles and then go to the Standard Object Permissions section and select Read and Edit access for the Document object.
- [CLM and DocGen Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_organization_wide_sharing_defaults.htm&release=264.0.0&type=5 "You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.")Define the default access level for an object's record with organization-wide sharing settings. Go to Setup and open **Sharing Settings** and set up the Organization-Wide Defaults. Refer to to see the recommended default access level for CLM and DocGen objects.
- [CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.")Refer to to see a detailed mapping of the recommended CLM and DocGen persona with the required permission sets and sample permission sets, along with other common permission sets.