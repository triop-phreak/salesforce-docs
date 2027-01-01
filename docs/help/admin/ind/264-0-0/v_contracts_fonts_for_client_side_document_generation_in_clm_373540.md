---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7dd52ad2fb3676279a926a9886a1e1f7ddce412e9e0e04fe0f02a8afd7b621
title: Fonts for Client-Side Document Generation in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_fonts_for_client_side_document_generation_in_clm_373540.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_client_side_document_generation_in_clm_373540.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c94d89eaff1769bb630ee73c69fab2f8f4d9448e581130fdd1a9feb2a14f984
description: Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Fonts for Client-Side Document Generation in CLM

Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You can use the Installation Assistant to help you automate this process. Go to the **Diagnostics** tab, and follow the instructions in the **Add Extended Font** step or **Delete Extended Font** step.

![Use Diagnostics tab to add and delete extended font from vlocity installation assistant.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/viaaddanddeletefont.png)

Default fonts are installed automatically:

- Open Sans
- Liberation
- Wingdings
- Arimo (Arial)
- Carlito (Calibri)
- Caladea (Cambria)

From the fonts folder in the [Salesforce Industries Process Library](https://github.com/salesforce-misc/Salesforce-Contracts/tree/main/contract-lifecycle-management/fonts), you can download these extended font files.

- Roboto
- Roboto Mono
- Tinos
- Noto Sans Thai
- Cousine (Courier New):

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Extended fonts are supported for Microsoft Word DOCX templates only, not for Web templates.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

If you want to use custom fonts not in the extended fonts lists, complete the setup tasks in [Add Custom Fonts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_custom_fonts.htm&release=264.0.0&type=5 "When you have custom fonts created by your company, you must complete setup tasks to install them before you can use them."). Custom fonts are fonts that your company has created. You must own the licensing for these fonts.

To get the font files for these extended fonts, contact Salesforce Support:

- Default Korean
- Default Japanese
- Default Japanese No Cover
- Default Simplified Chinese
- Default Simplified Chinese No Cover
- Default Traditional Chinese
- Default Traditional Chinese No Cover
- MS Mincho (Japanese)

- **[Add Client-Side Fonts in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_client_side_fonts_in_clm_373605.htm&release=264.0.0&type=5)**  
    Complete these steps to add fonts, or follow the instructions in the Vlocity Installation Assistant on the **Diagnostics** tab for the **Add Extended Font** step.
- **[Delete Client-Side Fonts in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_delete_client_side_fonts_in_clm_373684.htm&release=264.0.0&type=5)**  
    Complete these steps to manually delete fonts, or follow the instructions in the Vlocity Installation Assistant on the **Diagnostics** tab for the **Delete Extended Font** step.
- **[Add Custom Fonts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_custom_fonts.htm&release=264.0.0&type=5)**  
    When you have custom fonts created by your company, you must complete setup tasks to install them before you can use them.