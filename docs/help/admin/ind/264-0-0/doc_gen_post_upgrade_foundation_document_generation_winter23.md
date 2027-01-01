---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30799a374decda82cb21c7993043a17d1ab58fbc6558640d002066c85e520675
title: Post-Upgrade Omnistudio Document Generation Winter '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_post_upgrade_foundation_document_generation_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_upgrade_foundation_document_generation_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08aeab255dc27a809ac9d9637acda5382b328bc50ff8a028ab9b6b0df8bf1701
description: The only upgrade task for Omnistudio Document Generation is installing new versions of the sample document generation Omniscripts.
products:
  - Omnistudio Document Generation
release: "264"
---
# Post-Upgrade Omnistudio Document Generation Winter '23 and later releases

The only upgrade task for Omnistudio Document Generation is installing new versions of the sample document generation Omniscripts.

1. From Setup, in the **Quick Find** box, enter **static**.
2. Click **Static Resources**.
3. From the View list, select **All**.
4. Click the letter **F**.
5. Click **fnddocGenerationSampleLwc**.
6. Right-click **View File** and select **Save Link As...**.
7. Save the file as omnistudio\_\_fndocGenerationSampleLwc.json.
8. If you’re using server-side document generation, click **Static Resources** again. Otherwise skip to step 14.
9. From the View list, select **All**.
10. Click the letter **F**.
11. Click **fndServerSideDocumentGeneration**.
12. Right-click **View File** and select **Save Link As...**.
13. Save the file as omnistudio\_\_fndServerSideDocumentGeneration.json.
14. Go to the Document Template Designer tab.
15. Click **Import**.
16. Click **Browse** to find the omnistudio\_\_fnddocGenerationSampleLwc.json file.
17. Click **Next**.
18. Ensure that all items are selected, click **Next**.
19. Review the items to import, click **Next**.
20. If any error occurs, click **Ignore This Error**.
21. When the import is complete, click **Activate Now**.
22. Ensure that all items are selected, click **Next**.
23. Click **Done**.
24. If you’re using server-side document generation, repeat steps 15 through 23 for the omnistudio\_\_fndServerSideDocumentGeneration.json file you saved in step 13.
25. In the App Launcher, type omni and select **Omnistudio**. The Omnistudio Omniscripts tab opens.
26. Verify that the docGenerationSample/fndSingleDocxLwc, docGenerationSample/fndMultiDocxLwc, docGenerationSample/fndMultiPDFConvertLwc and docGenerationSample/fndSingleDocxServersideLwc Omniscripts are listed.
27. To ensure that the Omniscripts are active, deactivate and reactivate them:
    1. Expand **docGenerationSample/fndSingleDocxLwc**.
    2. Next to the highest version, click the dropdown arrow and click **Deactivate**.
    3. Click the dropdown arrow again and click **Activate**. If a warning message appears, click **OK**.
    4. Repeat these steps for the **docGenerationSample/fndSingleDocxServersideLwc**, **docGenerationSample/fndMultiDocxLwc**, and **docGenerationSample/fndMultiPDFConvertLwc** Omniscripts.
28. Replace Custom DocGen Standard Permission Set with DocGen User Permission Set.
    
    This step is applicable only to customers who upgraded from Winter '23 to Spring '23. For more information, see [Replace Custom DocGen Standard Permission Set with DocGen User Permission Set Spring '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_upgrade_replace_custom_docgen_standard_permission_set_with_docgen_user_permission_set_spring_23.htm&release=264.0.0&type=5 "The DocGen User permission set is available with the Spring '23 release under the DocGen Designer permission set license. Use the DocGen User permission set instead of your customized DocGen standard user permission set. The steps to replace your custom DocGen permission set with the DocGen User permission set are not mandatory.").

- **[Replace Custom DocGen Standard Permission Set with DocGen User Permission Set Spring '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_upgrade_replace_custom_docgen_standard_permission_set_with_docgen_user_permission_set_spring_23.htm&release=264.0.0&type=5)**  
    The DocGen User permission set is available with the Spring '23 release under the DocGen Designer permission set license. Use the DocGen User permission set instead of your customized DocGen standard user permission set. The steps to replace your custom DocGen permission set with the DocGen User permission set are not mandatory.