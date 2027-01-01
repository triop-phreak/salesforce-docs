---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b2e05b0597bf84127020f2374db94a5c7c87349354512d0164c3ed5ac51446f
title: Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_docgen_designer_standard_user_permission_set_foundation_docgen_summer22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_docgen_designer_standard_user_permission_set_foundation_docgen_summer22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e9a195da8754ff4f184a64ebe809781d16841305be0934650bfab78271be4c5
description: To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Summer '22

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