---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15bf9471ea21551602f9bb3f875b70553352dde5877350136d39b85eed10aee0
title: Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01c626d2eb90bb9d23aad85b0ea7f0752cab9d120b7a36a01b32a80d32a8a8fe
description: To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation

To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste this statement in the Enter Apex Code dialog box:
    
    ```
    omnistudio.DocgenPostInstallClass.createPermissionSet();
    ```
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.
7. Assign the permission set to your users.