---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bdf706432e4440e23e0f0c219f8d43b4eccf972435da8cfee11eecf1ff3e74b
title: Configure Translation for the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_translation_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_translation_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a3eb11fd5146afe0fc127222756309054657489eab3fdc0141123947b09adbe
description: If you want to use more languages than the base language, you can configure the Product Designer to display object and field labels in languages other than English. You must manage the Commercial and Technical catalog in a single base language, such as English, Spanish, French, etc. Switching to another language for catalog administration is not supported.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Translation for the Product Designer

If you want to use more languages than the base language, you can configure the Product Designer to display object and field labels in languages other than English. You must manage the Commercial and Technical catalog in a single base language, such as English, Spanish, French, etc. Switching to another language for catalog administration is not supported.

You can translate the names and descriptions of catalog data to multiple languages for rendering in CPQ operations or eCommerce applications. Translation is supported by the Multilingual Product Catalog Feature.

For reference, see [Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_shared_catalog.htm&language=en_US).

Use the following instructions to enable the translation of the Product Designer for languages other than English. For every deployment or upgrade, follow these post-install steps for translation and upload the translated JSON file.

- **[Translate Tabs and Labels](https://help.salesforce.com/s/articleView?id=ind.comms_translate_tabs_and_labels.htm&release=264.0.0&type=5)**  
    The process for enabling translation is to navigate to the Vlocity Product Designer (Vlocity Product console) and open the Vlocity Attribute tab/record page. Create it if it's not available. Then, get all objects from "Applicable Objects" and translate the value of each object.
- **[Translate Product Designer App Strings](https://help.salesforce.com/s/articleView?id=ind.comms_translate_vlocity_product_designer_app_strings.htm&release=264.0.0&type=5)**  
    The tabs of the Vlocity Product Designer contain app strings. To get the Vlocity Product Designer app strings:
- **[Translate Display Names of Sections and Section Elements in the Product2 Layout](https://help.salesforce.com/s/articleView?id=ind.comms_translate_display_names_of_sections_and_section_elements_in_the_product2_layout.htm&release=264.0.0&type=5)**  
    Translate display names of sections and section elements in the Product2 Layout.
- **[Set the Language and Verifying Translation](https://help.salesforce.com/s/articleView?id=ind.comms_set_the_language_and_verifying_translation.htm&release=264.0.0&type=5)**  
    You can set any of the supported languages by setting the Catalog Administrator user profile locale to the base language selected for Catalog Administration. Verify that object names have changed to the selected language.