---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c8869a58fe6f25645355937836848eeb9816a932b1b198aa7372221b0e2922
title: Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95aa4f60e00b5e5465a69addca8400688ad250a4cb8cc6ac2ee88f443f8aec27
description: To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '22

To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console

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