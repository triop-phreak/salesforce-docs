---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6985fd22a181e7422bb583304d989967fb3b361f44bc88d987040fab1d798e09
title: Modify String Translations in Vlocity Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_modify_string_translations_in_vlocity_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_modify_string_translations_in_vlocity_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2daa60ddbe066c9c69e023328f468dca1d44cf4698bb04e935afe750f1a2882d
description: Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Modify String Translations in Vlocity Product Console

Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.

Before You Begin

- Activate the needed locales (languages).
- Enable multi-language support in Vlocity CMT Administration.
- Configure objects and their fields for multi-language support.
- Run the Create Translation job to extract product data (base language) for translation.

For details on these tasks, see [Configuring Multi-Language Support for Shared Catalog](https://help.salesforce.com/s/articleview?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&type=5).

To modify translated strings:

1. Go to the Vlocity Product Console.
    
    ![The Vlocity Product Console with String Translations highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/cmt_product_console_string_translations1.png)
2. Click **String Translations**.
    
    ![The String Translations page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/cmt_product_console_string_translations2.png)
    
    From this page, you can:
    
    1. Search for master text and translated text
    2. Click the filter icons to filter by master text, translated text, and locale.
    3. Click the column headings to sort by master text, translated text, and locale.
    4. Click the Edit icon for any row to edit the associated translation text.
    
    Ensure that the Locale field matches the Values field from the Global Value set for Vlocity Locale Code.
3. If editing a string, type the translation into the **Translated Text** field, and click **Save**.