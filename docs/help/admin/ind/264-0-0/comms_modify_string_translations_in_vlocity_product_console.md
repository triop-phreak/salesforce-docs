---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c30fc4b948d67786230b6e3b46ab1cfe8d22556272dee009d965e4fee0fc8b3b
title: Modify String Translations in Vlocity Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_modify_string_translations_in_vlocity_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_modify_string_translations_in_vlocity_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751fc4b61e4835053c7a8d677b42717d3d4560ac9aa6dc6658a7053efbbcf264
description: Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Modify String Translations in Vlocity Product Console

Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.

Before You Begin

- Activate the needed locales (languages).
- Enable multi-language support in Vlocity CMT Administration.
- Configure objects and their fields for multi-language support.
- Run the Create Translation job to extract product data (base language) for translation.

For details on these tasks, see [Configuring Multi-Language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&release=264.0.0&type=5 "You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:").

To modify translated strings:

1. Go to the Vlocity Product Console.
    
    ![The Vlocity Product Console with String Translations highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_product_console_string_translations1.png)
2. Click **String Translations**.
    
    ![The String Translations page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_product_console_string_translations2.png)
    
    From this page, you can:
    
    - Search for master text and translated text
    - Click the filter icons to filter by master text, translated text, and locale.
    - Click the column headings to sort by master text, translated text, and locale.
    - Click the Edit icon for any row to edit the associated translation text.
    
    Ensure that the Locale field matches the Values field from the Global Value set for Vlocity Locale Code.
3. If editing a string, type the translation into the **Translated Text** field, and click **Save**.

**See Also**

- [Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_shared_catalog.htm&language=en_US)
- [Configuring Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&language=en_US)
- [Set String Translation in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_set_string_translations_in_product_designer.htm&language=en_US)