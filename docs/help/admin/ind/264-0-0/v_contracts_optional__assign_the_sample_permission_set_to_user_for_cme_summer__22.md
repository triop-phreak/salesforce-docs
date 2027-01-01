---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ec8f4b2a86eeb667571f45b9b2e257b9c0fdd865affad24e240c03021b0ddb
title: "Optional: Assign the Sample Permission Set to User for CME Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__assign_the_sample_permission_set_to_user_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__assign_the_sample_permission_set_to_user_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b97e53dbc658c85fa45112eeb72c95f0712bd0a6596faf8e0fb3c7fefb0c92e6
description: Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Assign the Sample Permission Set to User for CME Summer '22

Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.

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

**See Also**

[CLM and DocGen Sample Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_cme.htm&release=264.0.0&type=5 "Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.")