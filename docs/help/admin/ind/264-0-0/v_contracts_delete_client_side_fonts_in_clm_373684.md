---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7125fe71eb5e957063cfcd8c49f8fff835d114300933fe8aae8ced1a85cf52a2
title: Delete Client-Side Fonts in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_delete_client_side_fonts_in_clm_373684.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_delete_client_side_fonts_in_clm_373684.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b613380e598c0075065d3f86e4471e17914462aabd835e6a2b65c1f361c424c
description: Complete these steps to manually delete fonts, or follow the instructions in the Vlocity Installation Assistant on the Diagnostics tab for the Delete Extended Font step.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Delete Client-Side Fonts in CLM

Complete these steps to manually delete fonts, or follow the instructions in the Vlocity Installation Assistant on the **Diagnostics** tab for the **Delete Extended Font** step.

1. Log into your company's org.
2. In Static Resources, find the name of the static resource file that corresponds to the font that you want to delete.
    
    Example: `cs_vlocity_webfonts_roboto`
3. In the Developer Console, run the following script:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Replace fontname with the name of the font and replace namespace with the namespace of your company's org: `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`.
    
    ```
    Set<String> fonts = new Set<String>(); 
    fonts.add('cs_vlocity_webfonts_fontname');
    namespace.CmPostInstallClass.deleteCustomFontFiles(true, fonts);
    ```
4. Close the Developer Console.
5. Verify the fonts are deleted.
    1. From Setup, go to Static Resources.
    2. Click **cs\_vlocity\_webfonts\_main**.
    3. Click **View file** to download the Zip file.
    4. Open the Zip file.
    5. Open the **fonts.json** file. Verify the file doesn't contain references to the font you deleted.​