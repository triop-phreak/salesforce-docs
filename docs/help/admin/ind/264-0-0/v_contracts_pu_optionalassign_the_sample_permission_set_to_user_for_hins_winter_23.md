---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40edcfabb9482e113831413ff6c86ed31e3790da412a0ec5e23303fe7b224153
title: "Optional: Assign the Sample Permission Set to User for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optionalassign_the_sample_permission_set_to_user_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalassign_the_sample_permission_set_to_user_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8eabe31f1facbd23416994cdd63524fb27f0ee245cc08384307c11209858f12
description: In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Assign the Sample Permission Set to User for HINS Winter '23 and Later Releases

In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.

For more information on sample permission sets, see [CLM and DocGen Sample Permission Sets for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_hins_365165.htm&release=264.0.0&type=5 "Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.").

Here's a list of permission sets:

- DocGenInd Design All
- DocGenInd Runtime All
- DocGenInd DocuSign Runtime All
- CLMInd Admin All
- CLMInd Runtime All
- CLMInd DocuSign Runtime All

To assign sample permission sets to your user, perform the following steps:

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click the name of the user (not the Edit link).
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. In the **Available Permission Set** list, select the sample Permission Set you want to add.
5. Click **Add**, then **Save**.
6. Repeat steps 1 - 6 to assign sample permission sets to other users.