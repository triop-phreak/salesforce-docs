---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ba1966d6bd50900a7e5b044479988135378a7b1d7560902ff49a3e375f69045
title: Replace Custom DocGen Standard Permission Set with DocGen User Permission Set Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_post_upgrade_replace_custom_docgen_standard_permission_set_with_docgen_user_permission_set_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_upgrade_replace_custom_docgen_standard_permission_set_with_docgen_user_permission_set_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad555885bbc584e7d142f12b56f64748e0316542216e6a016fe6c45e672fc91d
description: The DocGen User permission set is available with the Spring '23 release under the DocGen Designer permission set license. Use the DocGen User permission set instead of your customized DocGen standard user permission set. The steps to replace your custom DocGen permission set with the DocGen User permission set are not mandatory.
products:
  - Omnistudio Document Generation
release: "264"
---
# Replace Custom DocGen Standard Permission Set with DocGen User Permission Set Spring '23

The DocGen User permission set is available with the Spring '23 release under the DocGen Designer permission set license. Use the DocGen User permission set instead of your customized DocGen standard user permission set. The steps to replace your custom DocGen permission set with the DocGen User permission set are not mandatory.

This section applies only if you created a custom DocGen standard user permission set by assigning custom permissions without the additional rights associated with the DocGen Designer permission set license in a prior release.

1. In Setup, enter Perm in the Quick Find box, and then select **Permission Sets**.
2. Click your custom DocGen standard user permission set, and then click **Manage Assignments**.
3. Select the users who are assigned a custom permission set, and click **Remove Assignment**.
4. Assign DocGen User permission set.
    1. Open the DocGen User permission set, and click **Manage Assignments**.
    2. Click **Add Assignment**, and select your user.
    3. Click **Next**, and click **Assign**.