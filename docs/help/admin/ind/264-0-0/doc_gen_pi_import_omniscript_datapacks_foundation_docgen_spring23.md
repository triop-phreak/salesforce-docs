---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe16804b80c1530c630a56f8c1458adee1763b32b11e0bffe3d4a595f833dcc
title: Import the Omniscript DataPacks for Omnistudio Document Generation Spring '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_import_omniscript_datapacks_foundation_docgen_spring23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_import_omniscript_datapacks_foundation_docgen_spring23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30f5d61c8f24dd7a90eb935a5c966c893d56e8cdcd31c2f9ed974f3ab8c7c9c
description: The sample Omniscripts are provided as Static Resources, which you download and then import.
products:
  - Omnistudio Document Generation
release: "264"
---
# Import the Omniscript DataPacks for Omnistudio Document Generation Spring '23 and later releases

The sample Omniscripts are provided as Static Resources, which you download and then import.

1. From Setup, in the **Quick Find** box, enter **static**.
2. Click **Static Resources**.
3. From the View list, select **All**.
4. Click the letter **F**.
5. Click **fnddocGenerationSampleLwc**.
6. Right-click **View File** and select **Save Link As...**.
7. Save the file as omnistudio\_\_fnddocGenerationSampleLwc.json.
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
25. In the App Launcher, type omni and select **Omniscripts**. The Omnistudio Omniscripts tab opens.
26. Verify that the docGenerationSample/fndSingleDocxLwc, docGenerationSample/fndMultiDocxLwc, docGenerationSample/fndMultiPDFConvertLwc and docGenerationSample/fndSingleDocxServersideLwc Omniscripts are listed.