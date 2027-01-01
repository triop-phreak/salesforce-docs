---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff0c62baac0703cf43dc957ef3e0402e82a70ce42ef095512fb71811b8157ad5
title: Assign Permission Set Groups to Users for Omnistudio Document Generation Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_assign_permission_set_groups_foundation_docgen_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_assign_permission_set_groups_foundation_docgen_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f25b5ef4a1c3f4046509f2b60c78c6265aef7bd7757fade68cbc3988b1dda0db
description: This task applies to new users that need Omnistudio Permission Set Groups with DocGen Permission Sets assigned to them.
products:
  - Omnistudio Document Generation
release: "264"
---
# Assign Permission Set Groups to Users for Omnistudio Document Generation Winter '23

This task applies to new users that need Omnistudio Permission Set Groups with DocGen Permission Sets assigned to them.

1. From Setup, enter users in the Quick Find box, then select **Users**.
2. Click **Edit** next to the name of a user to whom you want to assign the Permission Set Group.
3. Make sure the **User License** is set to Salesforce.
4. Set the **Profile** to one of the profiles you cloned when you followed the Omnistudio post-installation instructions.
5. Click **Save**.
6. Click the name of the user (not the Edit link).
7. In the Permission Set Group Assignments related list, click **Edit Assignments**.
8. In the **Available Permission Set Groups** list, select the Permission Set Group appropriate for this user. Click **Add**, then **Save**.
9. If a **review the following license assignment** prompt appears, click **Continue**.
10. Repeat these steps for each user.