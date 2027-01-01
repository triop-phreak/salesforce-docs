---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 213c9e287c7680ffc72629df5b062d22717035a63eb4b5c3605bb9d526f2c0fc
title: Add Client-Side Fonts in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_client_side_fonts_in_clm_373605.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_client_side_fonts_in_clm_373605.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ffad66944f4a72237b4d8684fa868126d1714aa3f2da76af4acdb20e92bc799
description: Complete these steps to add fonts, or follow the instructions in the Vlocity Installation Assistant on the Diagnostics tab for the Add Extended Font step.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Client-Side Fonts in CLM

Complete these steps to add fonts, or follow the instructions in the Vlocity Installation Assistant on the **Diagnostics** tab for the **Add Extended Font** step.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

This procedure is for adding fonts with a file size of less than 2.9 MB. If the font size is greater, contact Vlocity Support.

1. Log into your company's org.
2. Check your Static Resources and see if you have **cs\_vlocity\_webfonts\_main** already installed. If not, complete the following procedure.
    
    - In the Developer Console, run the following script:
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        Replace namespace with the namespace of your company's org: `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`.
        
        ```
        
        namespace.CmPostInstallClass.preparePdfFontLibrary(false, null); 
        ```
3. Go to the Knowledge Base article that contains the font files of the font you want to add, and download the font Zip file.
4. Log into your company's org.
5. From Setup, in the Quick Find box, enter **static**.
6. Click **Static Resources**.
7. Click **New**.
8. In the Name field, enter the name of the font Zip file by using the following naming convention: `cs_vlocity_webfonts_fontname`.
9. In the File field, click **Choose File** and browse to the download location of the font Zip file.
10. Click **Save**.
11. In the Developer Console, run the following script:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Replace fontname with the name of the font and replace namespace with the namespace of your company's org: `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`.
    
    ```
    Set <String> fonts = new Set<String>();
    fonts.add('cs_vlocity_webfonts_fontname');
    namespace.CmPostInstallClass.preparePdfFontLibrary(true, fonts); 
    ```
12. Close the Developer Console.
13. Verify the fonts are installed.
    1. From Setup, go to Static Resources.
    2. Click **cs\_vlocity\_webfonts\_main**.
    3. Click **View file** to download the Zip file.
    4. Open the Zip file.
    5. Open the **fonts.json** file. Verify the file contains references for the font you installed.