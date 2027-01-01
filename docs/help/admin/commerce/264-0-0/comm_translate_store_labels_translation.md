---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f2337178a4d8aad0e39de5454ba877ef648ef0c7f15d9bae5c91e9c32809d15
title: Localize Store Labels in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_translate_store_labels_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_translate_store_labels_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a213b6a9c615c550a5b26d7d4c1cd268e65a7c31af5154611194acaaa26f99b6
description: When you add languages to Experience Builder, some component labels are translated for you into the selected language. If you add more languages, you can translate your B2B store’s text elements in bulk by using the translation tool. You can also translate configurable labels manually in the component properties.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Localize Store Labels in Bulk

When you add languages to Experience Builder, some component labels are translated for you into the selected language. If you add more languages, you can translate your B2B store’s text elements in bulk by using the translation tool. You can also translate configurable labels manually in the component properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. On your store’s home page, click **Website Design**, and then click **Experience Builder**.
2. Click ![Experience Builder Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Languages**.
3. Click **Add Languages** or **Edit Languages**, and choose which languages to make available for your store.
4. Click **Export Content**.
5. Select the language that you want to translate to, and click **Export**.
6. From [GitHub](https://github.com/forcedotcom/b2b-commerce-on-lightning-quickstart/tree/master), click **Code**, and then click **Download ZIP**.
7. Unzip the file, and select **examples** | **xlf translator** | **engine** | **index.html**.
    
    You're redirected to the translation tool.
8. In the translation tool, click **Upload File**, upload the XLF file, and click **Translate**.
    
    The XLF file is translated.
9. Go to the Experience Builder Languages settings page and under Import Translated Content, click **Upload File** and upload your translated file.
10. At the top of the navigation bar, click ![Languages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_language_icon.png) and select the store’s language.
    
    Your store is translated to the selected language.

#### See Also

- [Manually Localize Store Labels](https://help.salesforce.com/s/articleView?id=commerce.comm_translate_store_labels_manually.htm&release=264.0.0&type=5 "Some B2B component labels are translated for you into the store's selected language, but you need to manually translate some labels. To translate your store’s text elements in bulk, use the translation tool.")