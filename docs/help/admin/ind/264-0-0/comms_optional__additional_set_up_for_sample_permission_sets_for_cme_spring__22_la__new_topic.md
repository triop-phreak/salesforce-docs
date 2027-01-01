---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd68daeeee66a880dad60d22e10db1fd361a93443a56c1ea0be3f9fbe07caac5
title: "Optional: Additional Set Up for Sample Permission Sets for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__additional_set_up_for_sample_permission_sets_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__additional_set_up_for_sample_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1afd21821d6b4b49cfd05648c2045d0cd44c0a3c99cd0bfcfd37985b673085a
description: In the above tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: Additional Set Up for Sample Permission Sets for CME Spring '22

In the above tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.

- Provide read and edit access to the Document object, for users who are assigned DocGenInd All Designer and DocGenInd Runtime All sample permission sets. From Setup, open Profiles and then go to the Standard Object Permissions section and select Read and Edit access for the Document object.
- Define the default access level for an object's record with organization-wide sharing settings. Go to Setup and open **Sharing Settings** and set up the Organization-Wide Defaults. Refer to [CLM and DocGen Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_organization_wide_sharing_defaults.htm&language=en_US) to see the recommended default access level for CLM and DocGen objects.
- Refer to [CLM and DocGen Permission Set Combinations with Other Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme.htm&language=en_US) to see a detailed mapping of the recommended CLM and DocGen persona with the required permission sets and sample permission sets, along with other common permission sets.