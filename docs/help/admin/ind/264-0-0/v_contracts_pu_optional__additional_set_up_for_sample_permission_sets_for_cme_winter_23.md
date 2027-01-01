---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ace030fbd8671cc4e675fa12ddf9ba6d4bbba17aebeadbfacb63b4153d21e0a
title: "Optional: Additional Set Up for Sample Permission Sets for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87808072bf91db3e342291e4149a03b5a083dc2112c814de1af4863818b737fb
description: In the earlier tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Additional Set Up for Sample Permission Sets for CME Winter '23 and Later Releases

In the earlier tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.

- Provide read and edit access to the Document object, for users who are assigned DocGenInd All Designer and DocGenInd Runtime All sample permission sets. From Setup, open Profiles and then go to the Standard Object Permissions section and select Read and Edit access for the Document object.
- Define the default access level for an object's record with organization-wide sharing settings. Go to Setup and open **Sharing Settings** and set up the Organization-Wide Defaults. Refer to [CLM and DocGen Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_organization_wide_sharing_defaults.htm&release=264.0.0&type=5 "You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.") to see the recommended default access level for CLM and DocGen objects.
- Refer to [CLM and DocGen Permission Set Combinations with Other Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme.htm&release=264.0.0&type=5 "Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.") to see a detailed mapping of the recommended CLM and DocGen persona with the required permission sets and sample permission sets, along with other common permission sets.