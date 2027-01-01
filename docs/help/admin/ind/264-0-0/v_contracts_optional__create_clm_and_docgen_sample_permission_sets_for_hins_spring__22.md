---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 681f8468a2973b41477743df6a7265e1a720303bfb51947585538ee8ce640fad
title: "Optional: Create CLM and DocGen Sample Permission Sets for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__create_clm_and_docgen_sample_permission_sets_for_hins_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__create_clm_and_docgen_sample_permission_sets_for_hins_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2675e0de4645cc7d4189e91df1a38d7736eff23fb659fe14cf53a92f80deefa
description: You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create CLM and DocGen Sample Permission Sets for HINS Spring '22

You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The sample permission sets are recommended set of minimum permissions that just cover the basics. You can modify any of these permission sets to meet the needs of your users.

Run an Apex command in Developer Console to create CLM and DocGen Sample Permission Sets.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. Paste the following code into the **Enter Apex Code** dialog box to create CLM permission sets:
    
    ```
    vlocity_ins.ClmPermissionSetUtils.createCLMIndustriesPermissionSets();
    ```
    
    vlocity\_ins is a namespace. Substitute the namespace for your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Repeat the steps 2 - 5 but paste the following code to create DocGen permission sets in step 3:
    
    ```
    vlocity_ins.ClmPermissionSetUtils.createDocGenIndustriesPermissionSets();
    ```
7. Close the Developer Console.
8. The following CLM and DocGen sample permission sets are added:
    
    - DocGenInd\_Design:All
    - DocGenInd\_Runtime:All
    - DocGenInd\_DocuSignRuntime\_All
    - CLMInd\_Admin\_All
    - CLMInd\_Runtime\_All
    - CLMInd\_CLMDocuSignRuntime\_All

**See Also**

[CLM and DocGen Sample Permission Set Reference for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.htm&release=264.0.0&type=5 "Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.")