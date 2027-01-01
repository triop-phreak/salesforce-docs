---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e66ad92703fb256a6c3f92154859f69528ce11ca3a66b61bbaa9bac53b55b7b0
title: Install DataPack for Product Report with OmniStudio Standard Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_install_datapack_for_product_report_with_omnistudio_standard_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report_with_omnistudio_standard_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe071f10c817f0a63757f2aa89e40fbeb32284741e11615cf0284a5c7d1f109e
description: This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install DataPack for Product Report with OmniStudio Standard Runtime

This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.

1. Create a new folder on your computer to use as your IDX repository folder.
    
    If you already have an IDX repository folder, you can skip this step.
2. Download and extract the [IP-DR-EPC.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ip-dr-epc.zip) file.
    
    The extracted vlocity folder contains the Integration Procedures and Omnistudio Data Mapper components for the OmniStudio enabled Orgs.
3. Copy the vlocity folder to your IDX repository folder.
4. Open the IDX Workbench application and click the **Configure Workspace** icon.
5. In the Configure Workspace window, for Repository, click the dropdown arrow and then select **New Repository**.
6. In the New Repository window, click **Choose** and select your IDX repository folder.
7. Select your repository folder as the source.
8. Under Target, click **New Environment** and login to your Salesforce org.
9. Under Project, click **New Project**.
10. Enter a project name, and select **Vlocity Types: All and Salesforce Types: All**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note To select all DataPacks, click **Select all items**.
11. Click **Fetch Datapacks**.
12. Click **Select All** and move to the Selected DataPacks section.
13. Save your changes.
    
    Fetching DataPacks can take a few minutes.
14. Select **All changed items** and click **Migrate with Dependencies**.