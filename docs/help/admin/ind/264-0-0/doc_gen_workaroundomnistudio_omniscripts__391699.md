---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 520b0a0eaf0d9b50878087a4f18f93070797ceefd128c5b3322aea113298a783
title: "Workaround: Omnistudio Omniscripts"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_workaroundomnistudio_omniscripts__391699.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_workaroundomnistudio_omniscripts__391699.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b0ffb987c80003f5ab2d02e2ceed081de4f69ba81612a0caca60273ecb4f8ec
description: If you installed the Omnistudio package before installing the Salesforce Industry package, when you try to use either the fndSingleDocxLwc or fndSingleDocxServersideLwc Omnistudio OmniScripts, an error message can appear. This procedure is a workaround to activate the Omnistudio Omniscripts by modifying the namespace value to match the Omnistudio namespace value.
products:
  - Omnistudio Document Generation
release: "264"
---
# Workaround: Omnistudio Omniscripts

If you installed the Omnistudio package before installing the Salesforce Industry package, when you try to use either the fndSingleDocxLwc or fndSingleDocxServersideLwc Omnistudio OmniScripts, an error message can appear. This procedure is a workaround to activate the Omnistudio Omniscripts by modifying the namespace value to match the Omnistudio namespace value.

1. Open the latest version of the fndSingleDocxLwc Omniscript.
2. To deactivate the Omniscript, click **Deactivate Version** .
3. Expand the PickTemplate step.
    
    ![The PickTemplate step with the Omnistudio namespace location highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_pickatemplate_fnd_omniscript.png)
4. From the Properties tab, click the **Lightning Web Component Name** field. Change the value to Omnistudio package namespace.
5. To activate the fnd Omniscript, click **Activate Version**.
6. Repeat the steps for the fndSingleDocxServersideLwc Omniscript.