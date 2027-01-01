---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6552834bc1e85507698c07a8bdf674cc9415ea22a7e08582cf77d4b79b38306e
title: "Optional: Assign the Sample Permission Set to User for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__assign_the_sample_permission_set_to_user_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__assign_the_sample_permission_set_to_user_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db1356ff866b064098c5e2eefd01db7955c4030c8e9da5e5f892f530fe073a46
description: Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Assign the Sample Permission Set to User for CME Winter '23 and Later Releases

Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.

For more information on sample permission sets, see [CLM and DocGen Sample Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_groups_for_cme.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. In CLM and DocGen, we recommend these sample permission sets and sample permission set groups for CME.").

Here's a list of permission sets:

- DocGenInd Design All
- DocGenInd Runtime All
- DocGenInd DocuSign Runtime All
- CLMInd Admin All
- CLMInd Runtime All
- CLMInd DocuSign Runtime All
- CLMInd FA Runtime All

To assign sample permission sets to your user, perform the following steps:

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click the name of the user (not the Edit link).
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. In the **Available Permission Set** list, select the sample Permission Set you want to add.
5. Click **Add**, then **Save**.
6. Repeat steps 1 - 6 to assign sample permission sets to other users.