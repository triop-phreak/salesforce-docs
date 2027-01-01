---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59f1d243cd2fb2749b23091f3638defa970d3923b5b535fd849e1829e960537e
title: Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec4b3da4caf713e61d42b269be319f733dba8d137b7d63f8cb31b1bc812f330
description: To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '23 and later releases

To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste this statement in the Enter Apex Code dialog box:`omnistudio.DocgenPostInstallClass.createPermissionSet();`
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.
7. Assign the permission set to your users.